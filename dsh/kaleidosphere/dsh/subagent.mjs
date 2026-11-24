import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

export const name = 'kaleidosphere-subagent';
export const inject = ['profileContext'];

export async function apply(ctx) {
  // 从宿主安装目录解析官方组件，避免被 profile 中其他插件的旧依赖遮蔽。
  let tool;
  try {
    const requireHost = createRequire(ctx.profileContext.installAnchor);
    const entry = requireHost.resolve('@deepseek-ai/dsh-tool-subagent');
    tool = await import(pathToFileURL(entry).href);
  } catch (error) {
    ctx.logger.warn(`KS 可选子代理组件不可用，请按会话可见的原生工具执行协调。原因 ${error.message}`);
    return;
  }

  // 服务由宿主异步提供。只在所需服务齐备时挂载可选工具。
  ctx.inject(tool.inject ?? [], async (runtime) => {
    let fiber;
    try {
      fiber = runtime.plugin(tool, { provider: 'spawn', toolName: 'ks_subagent' });
      await fiber.await();
    } catch (error) {
      await fiber?.dispose();
      runtime.logger.warn(`KS 可选子代理工具装载失败，请按会话可见的原生工具执行协调。原因 ${error.message}`);
    }
  });
}
