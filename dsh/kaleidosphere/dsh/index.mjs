import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const name = 'kaleidosphere';
export const inject = ['profileContext', 'skills'];

// 只注册随包技能，避免重复发现宿主已有的用户和项目技能。
export async function apply(ctx) {
  const requireHost = createRequire(ctx.profileContext.installAnchor);
  const entry = requireHost.resolve('@deepseek-ai/dsh-skill-filesystem');
  const filesystem = await import(pathToFileURL(entry).href);
  await ctx.plugin(filesystem, {
    providerName: 'kaleidosphere',
    includeDefaultRoots: false,
    bundledSkillDir: fileURLToPath(new URL('../skills/', import.meta.url)),
    watch: false
  }).await();
}
