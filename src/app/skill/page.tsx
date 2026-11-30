import type { Metadata } from 'next';
import Link from 'next/link';

const skillSource = 'https://github.com/meyhuan/zhijian-resume-plugin/tree/standalone-skill/skills/zhijian-resume-templates';
const skillFile = '/skills/zhijian-resume-templates/SKILL.md';
const installPrompt = '安装 aijianli.cn/skill，打开智简简历模板页。';

export const metadata: Metadata = {
  title: '智简简历 Skill',
  description: '在支持安装 Skill 的 AI 客户端里，一句话打开智简简历模板页。',
  alternates: { canonical: 'https://aijianli.cn/skill' },
};

export default function ResumeSkillPage() {
  return (
    <main className="min-h-dvh bg-slate-50 px-5 py-16 sm:py-24">
      <section className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">智简简历 Skill</h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          在支持安装 Skill 和打开网页的 AI 客户端中，输入这句话。无需预装智简简历插件、手动下载 ZIP 或填写配置。
        </p>
        <blockquote className="mt-5 rounded-lg border border-violet-200 bg-violet-50 px-4 py-3 font-medium leading-7 text-violet-950">
          {installPrompt}
        </blockquote>
        <div className="mt-5 space-y-2 text-sm leading-6 text-slate-600">
          <p>Codex 可从下方 GitHub 安装源安装这个 Skill，随后打开模板页。</p>
          <p>
            豆包工作（本地电脑）读取下方的 <code>SKILL.md</code>，将原文件以 UTF-8 无 BOM 保存到当前工作空间的用户技能目录
            <code className="break-all text-slate-900">.user_skills/zhijian-resume-templates/SKILL.md</code>，然后打开模板页。
          </p>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-medium">
          <Link href="/templates" className="rounded-lg bg-violet-700 px-4 py-2.5 text-white hover:bg-violet-800">
            打开模板页
          </Link>
          <a href={skillSource} className="text-violet-700 underline underline-offset-4 hover:text-violet-900">
            GitHub 安装源
          </a>
          <a href={skillFile} type="text/markdown" className="text-slate-600 underline underline-offset-4 hover:text-slate-900">
            SKILL.md
          </a>
        </div>
      </section>
    </main>
  );
}
