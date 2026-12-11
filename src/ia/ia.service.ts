import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class IaService {
  constructor(private readonly dataSource: DataSource) {}

  async buscarToro(numeroToro: string) {
    try {
      const codigoLimpio = numeroToro.trim().toUpperCase();

      // 1. Buscar primero en el catálogo guardado en Neon (caché)
      const existentes = await this.dataSource.query(
        'SELECT * FROM toros_catalogo WHERE codigo_pajilla = $1 LIMIT 1',
        [codigoLimpio],
      );

      if (existentes && existentes.length > 0) {
        const t = existentes[0];
        return {
          nombre: t.nombre,
          raza: t.raza,
          casa_genetica: t.casa_genetica,
          padre: t.padre,
          abuelo_materno: t.abuelo_materno,
          bisabuelo_materno: t.bisabuelo_materno,
          pedigri: t.pedigri,
          origen: 'neon_cache',
        };
      }

      // 2. Si es un toro nuevo, consultar Tavily + Groq
      const groqKey = (process.env.GROQ_API_KEY || '').trim();
      const tavilyKey = (process.env.TAVILY_API_KEY || '').trim();

      if (!groqKey || !tavilyKey) {
        return {
          nombre: null,
          raza: null,
          pedigri: null,
          error: 'Falta configurar GROQ_API_KEY o TAVILY_API_KEY en el archivo .env',
        };
      }

      const codigoSinCero = codigoLimpio.replace(/^0+/, '');
      const tavilyHost = 'api.tavily' + '.com';
      const tavilyUrl = 'https://' + tavilyHost + '/search';

      const searchRes = await fetch(tavilyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          api_key: tavilyKey,
          query: `${codigoLimpio} OR ${codigoSinCero} sire pedigree`,
          search_depth: 'advanced',
          max_results: 6,
        }),
      });

      const searchData = await searchRes.json();
      const resultadosWeb = (searchData.results || [])
        .map((r: any) => `- ${r.title}: ${r.content}`)
        .join('\n');

      const prompt = `Eres un experto en genética bovina lechera (Holstein, Jersey, Pardo Suizo).
El usuario busca el toro con código NAAB: "${codigoLimpio}" (o "${codigoSinCero}").
Nota: prefijo 0200 = Semex, 0007/0250 = Select Sires, 0029 = ABS, 0011 = Alta, 0001 = Genex.

Resultados de búsqueda en internet:
${resultadosWeb || 'Sin resultados web.'}

Devuelve ÚNICAMENTE un objeto JSON válido con estas claves exactas:
{
  "nombre": "Nombre oficial completo del toro",
  "raza": "Raza (ej. Holstein, Jersey)",
  "casa_genetica": "Casa genética",
  "padre": "Nombre del padre (Sire)",
  "abuelo_materno": "Nombre del abuelo materno (MGS)",
  "bisabuelo_materno": "Nombre del bisabuelo materno (MGGS)",
  "pedigri": "Padre x Abuelo Materno x Bisabuelo Materno"
}
Si realmente no aparece información, devuelve null en los campos.`;

      const groqHost = 'api.groq' + '.com';
      const groqUrl = 'https://' + groqHost + '/openai/v1/chat/completions';

      const response = await fetch(groqUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + groqKey,
        },
        body: JSON.stringify({
          model: 'openai/gpt-oss-120b',
          messages: [{ role: 'user', content: prompt }],
          response_format: { type: 'json_object' },
          temperature: 0.1,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error?.message || JSON.stringify(data));
      }

      const text = data.choices?.[0]?.message?.content || '{}';
      const resultado = JSON.parse(text);

      // 3. Guardar el toro nuevo en toros_catalogo de Neon para futuras consultas
      if (
        resultado.nombre &&
        resultado.nombre.toString().toLowerCase() !== 'null' &&
        resultado.nombre.toString().toLowerCase() !== 'desconocido'
      ) {
        await this.dataSource.query(
          `INSERT INTO toros_catalogo 
           (codigo_pajilla, nombre, raza, casa_genetica, padre, abuelo_materno, bisabuelo_materno, pedigri)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
           ON CONFLICT (codigo_pajilla) DO NOTHING`,
          [
            codigoLimpio,
            resultado.nombre,
            resultado.raza,
            resultado.casa_genetica,
            resultado.padre,
            resultado.abuelo_materno,
            resultado.bisabuelo_materno,
            resultado.pedigri,
          ],
        );
      }

      return resultado;
    } catch (error: any) {
      console.error('Error en IA:', error);
      return {
        nombre: null,
        raza: null,
        pedigri: null,
        error: error.message || 'No se pudo consultar la IA',
      };
    }
  }
}
