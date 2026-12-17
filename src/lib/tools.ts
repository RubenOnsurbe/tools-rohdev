// Estado de las herramientas decidido al compilar: una herramienta sale como
// "disponible" solo si su subdominio responde con un 2xx. Si no responde, da
// error o tarda demasiado, se queda como "proximamente" y sin enlace.
// El HTML resultante sigue siendo estático: el navegador no hace peticiones.
import data from '../data/tools.json';

export type ToolStatus = 'disponible' | 'proximamente';

export interface Tool {
	id: string;
	name: string;
	subdomain: string;
	category: string;
	description: string;
	icon: string;
	url: string | null;
	status: ToolStatus;
}

const TIMEOUT_MS = 8000;

async function isOnline(url: string): Promise<boolean> {
	try {
		const res = await fetch(url, {
			method: 'GET',
			redirect: 'follow',
			signal: AbortSignal.timeout(TIMEOUT_MS),
			headers: { 'user-agent': 'tools.rohdev.es-build-check' },
		});
		return res.ok;
	} catch {
		return false;
	}
}

async function resolveTools(): Promise<Tool[]> {
	const tools = await Promise.all(
		data.tools.map(async (t) => {
			const url = `https://${t.subdomain}`;
			const online = await isOnline(url);
			return { ...t, url: online ? url : null, status: (online ? 'disponible' : 'proximamente') as ToolStatus };
		}),
	);
	const live = tools.filter((t) => t.status === 'disponible').map((t) => t.subdomain);
	console.log(`[tools] online (${live.length}/${tools.length}): ${live.join(', ') || 'ninguna'}`);
	return tools;
}

// Una sola comprobación por proceso de compilación (o de servidor de desarrollo).
let cache: Promise<Tool[]> | undefined;
export function getTools(): Promise<Tool[]> {
	cache ??= resolveTools();
	return cache;
}

export const categories = data.categories;
