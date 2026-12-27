export type ShaderEnv = {
  reducedMotion: boolean;
  saveData: boolean;
  hasWebGL: boolean;
  coarsePointer: boolean;
  cores?: number;
  memory?: number;
};

/** Decide se o degradê anima ('live') ou fica como imagem parada ('static'). */
export function shaderMode(env: ShaderEnv): 'live' | 'static' {
  if (env.reducedMotion || env.saveData || !env.hasWebGL) return 'static';
  if (env.coarsePointer) {
    if (env.cores !== undefined && env.cores <= 4) return 'static';
    if (env.memory !== undefined && env.memory <= 4) return 'static';
  }
  return 'live';
}
