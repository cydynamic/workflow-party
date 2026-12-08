export default function kaleidosphere(pi) {
  pi.registerCommand('ks', {
    description: '使用 KaleidoSphere 管理项目、开发现场和火花',
    handler(args, ctx) {
      if (!ctx.isIdle()) {
        ctx.ui.notify('请在当前轮结束后再调用 /ks。', 'warning');
        return;
      }
      const request = args.trim() || '介绍 KaleidoSphere 的用途和可用能力。';
      pi.sendUserMessage(`/skill:ks ${request}`, { expandPromptTemplates: true });
    }
  });
}
