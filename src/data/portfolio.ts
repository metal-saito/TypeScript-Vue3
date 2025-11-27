import type { PortfolioData } from '../types/portfolio'

export const portfolioData: PortfolioData = {
  heroProfile: {
    name: 'Masaru Saito',
    title: 'Full-stack Engineer / Technical Lead',
    description:
      'Vue 3 + TypeScriptを軸に、ビジネス要件とエンジニアリングの架け橋となって価値提供までのリードタイムを最小化します。UXリサーチからアーキテクチャ設計、CI/CD自動化まで一気通貫で伴走することが得意です。',
    availability: 'リモート / フリーランス対応可',
    keywords: [
      'Vue 3 + Vite',
      'TypeScript',
      'Design System',
      'DX改善',
      'Domain Driven Design',
      'B2B SaaS'
    ],
    actions: [
      {
        label: 'GitHubを見る',
        href: 'https://github.com/metal-saito',
        variant: 'primary',
        external: true
      },
      {
        label: '職務経歴書を請求',
        href: 'mailto:contact@metal-saito.dev?subject=Portfolio',
        variant: 'secondary'
      },
      {
        label: '最新案件の相談',
        href: 'https://cal.com/',
        variant: 'ghost',
        external: true
      }
    ]
  },
  stats: [
    { label: '新規サービス立ち上げ', value: '6件', description: '要件整理〜リリース', accent: 'build' },
    { label: 'パフォーマンス改善', value: '-48%', description: 'FCP/TTI短縮', accent: 'perf' },
    { label: 'チーム組成/育成', value: '3チーム', description: '0→10名スケール', accent: 'team' },
    { label: 'テスト自動化', value: '420+', description: 'E2E/Contract', accent: 'quality' }
  ],
  skillSets: [
    {
      area: 'フロントエンドアーキテクチャ',
      level: 'Mastery',
      summary: 'Vue 3 + TypeScriptを核にしたデザインシステム、パフォーマンス最適化、アクセシビリティ対応をリード。',
      keywords: ['Vue 3', 'Nuxt', 'Pinia', 'Storybook', 'Playwright'],
      focus: 'スケーラブルなAtomic DesignとDX改善',
      proofPoints: [
        'UIコンポーネント化によりリリース頻度を2.3倍に向上',
        'Vite + Storybook統合でデザイナーハンドオフを自動化'
      ]
    },
    {
      area: 'バックエンド / API',
      level: 'Advanced',
      summary: 'Node.js + GoでGraphQL/REST APIを構築し、スキーマ駆動開発とObservabilityを整備。',
      keywords: ['Node.js', 'Go', 'PostgreSQL', 'gRPC', 'Prisma'],
      focus: 'ビジネスロジックを保守しやすい境界で切り出し',
      proofPoints: ['APIレイテンシを35%削減', 'BFF導入でフロント改修を半減']
    },
    {
      area: 'DevOps / DX',
      level: 'Expert',
      summary: 'GitHub ActionsやTurborepoによるCI/CD最適化、品質ゲートの自動化を推進。',
      keywords: ['GitHub Actions', 'Docker', 'Sentry', 'Datadog', 'Terraform'],
      focus: 'デプロイフローのボトルネックを継続的に可視化',
      proofPoints: ['デプロイ所要時間を90→18分に短縮', '障害検知をSlackに自動集約']
    },
    {
      area: 'チームファシリテーション',
      level: 'Advanced',
      summary: 'モブプロ/ドメインモデリングワークショップを設計し、技術判断を合意形成する仕組み化を支援。',
      keywords: ['Event Storming', 'Team Topologies', 'Scrum', 'OKR'],
      focus: '学習サイクルを回す仕掛けづくり',
      proofPoints: ['技術負債削減ロードマップでNPS +24pt', 'レビューリードタイムを60%削減']
    }
  ],
  experiences: [
    {
      company: 'Layered Insight Inc.',
      role: 'Lead Frontend Engineer',
      period: '2023.04 - 2025.03',
      summary:
        'B2BセキュリティSaaSの次期管理コンソールをVue 3 + Viteで再構築。権限管理やダッシュボード、監査ログなど複雑なUIを型安全に設計。',
      techStack: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'GraphQL', 'Storybook'],
      achievements: [
        'デザインシステム導入でUI実装速度を35%短縮',
        'GraphQL Codegenにより型不整合バグをゼロ件に抑制',
        '監査ログ画面で仮想スクロールを実装し描画時間を60%削減'
      ],
      outcome: 'ARR +18%に直結するエンタープライズプランを無停止でリリース'
    },
    {
      company: 'Plural Works',
      role: 'Full-stack Engineer',
      period: '2021.01 - 2023.03',
      summary:
        'HR SaaSの新規プロダクトで要件整理〜MVPリリースまでを担当。ドメインモデリングとBFF実装で複数プロダクト間の仕様差分を吸収。',
      techStack: ['Vue 3', 'Nuxt', 'Node.js', 'Go', 'PostgreSQL', 'gRPC'],
      achievements: [
        'BFFでAPI呼び出しを70%削減',
        'Nuxt + Vite SSR化でTTFBを40%改善',
        'フロント自動テスト420ケースを構築'
      ],
      outcome: 'MVPを12週でローンチし、初月で意向表明20社を獲得'
    },
    {
      company: 'Freelance',
      role: 'Product/Tech Advisor',
      period: '2018.05 - 2020.12',
      summary:
        'スタートアップ複数社で技術顧問として参画。PoC検証、KPI設計、開発プロセス整備を支援。',
      techStack: ['Vue', 'React', 'Firebase', 'AWS Lambda', 'Python'],
      achievements: [
        'プロトタイプ検証フレームのテンプレート化',
        'ロギング基盤を整備し障害一次切り分けを10分以内へ',
        'テックブログを共同執筆し採用リード獲得を2倍へ'
      ],
      outcome: '4社がシリーズA以降の資金調達に成功'
    }
  ],
  projects: [
    {
      title: 'Adaptive Insights Dashboard',
      description:
        'セキュリティログを俯瞰できるアダプティブUI。マルチテナント対応とリアルタイム集計をVue 3 Composition APIで実装。',
      highlights: [
        '仮想スクロール + 並列フェッチで10万行データを滑らかに描画',
        'GraphQLストリーミングのUIバインディングをhooks化'
      ],
      stack: ['Vue 3', 'TypeScript', 'Vite', 'urql', 'Tailwind CSS'],
      metrics: [
        { label: '利用部署', value: '14 teams', detail: 'セキュリティOps / CxO' },
        { label: '遅延', value: '< 180ms', detail: '主要操作の入力遅延' }
      ],
      domain: 'B2B',
      repo: 'https://github.com/metal-saito',
      status: 'Production'
    },
    {
      title: 'Personalized Hiring Hub',
      description:
        '候補者毎に体験を変化させる採用ダッシュボード。ワークフローエンジンをVueで可視化し、ドラッグ&ドロップUIを実現。',
      highlights: [
        '型安全なドラッグ&ドロップDSLでカスタムフローを構築',
        'Playwright + Contract Testでリグレッションゼロ'
      ],
      stack: ['Vue 3', 'Nuxt', 'Pinia', 'Node.js', 'Prisma'],
      metrics: [
        { label: 'CVR', value: '+26%', detail: 'スカウト返信率' },
        { label: 'Time to Hire', value: '-30%', detail: '選考リードタイム' }
      ],
      domain: 'B2B',
      repo: 'https://github.com/metal-saito',
      status: 'Production'
    },
    {
      title: 'R&D Visualization Toolkit',
      description:
        'WebGPUとVueを組み合わせたR&D用データ可視化ツール。研究者向けに再利用可能なチャートレシピを設計。',
      highlights: [
        'Composable APIで3D/2Dチャートを動的に組み合わせ',
        'Web Worker + Offscreen Canvasで描画を非同期化'
      ],
      stack: ['Vue 3', 'TypeScript', 'WebGPU', 'Vite', 'Vitest'],
      metrics: [
        { label: 'プロトタイプ数', value: '11', detail: '研究部門への提供テンプレート' },
        { label: '描画時間', value: '-62%', detail: '従来比' }
      ],
      domain: 'R&D',
      status: 'Beta'
    }
  ],
  impactHighlights: [
    {
      title: 'DX × デザインシステム',
      description: 'デザインと実装を同一ソースで管理し、バージョン互換性を自動検証。',
      badge: 'Systematize',
      metrics: [
        { label: 'UI再利用率', value: '78%', detail: 'Atomic Designベース' },
        { label: 'アクセシビリティ指標', value: 'AAA', detail: 'WCAGチェック' }
      ]
    },
    {
      title: '継続的デリバリー',
      description: 'GitHub Actions + Feature Flagで安全に本番へデプロイ。',
      badge: 'Ship Fast',
      metrics: [
        { label: 'デプロイ頻度', value: '15/week', detail: 'トランクベース開発' },
        { label: 'ロールバック時間', value: '< 5min', detail: '自動ヘルスチェック' }
      ]
    },
    {
      title: 'データドリブン改善',
      description: 'Sentry/Datadogを用いたObservabilityで仮説検証ループを最短化。',
      badge: 'Measure',
      metrics: [
        { label: '障害検知→一次対応', value: '12min', detail: 'オンコール平均' },
        { label: 'UX課題検知', value: '40+', detail: 'セッションリプレイ/月' }
      ]
    }
  ],
  certifications: [
    { title: 'Vue.js Certified Expert', issuer: 'Vue School', year: '2024', focus: 'Architecture' },
    { title: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon', year: '2023', focus: 'Infrastructure' },
    { title: 'Scrum Professional', issuer: 'Scrum.org', year: '2022', focus: 'Team Facilitation' }
  ],
  contact: {
    email: 'contact@metal-saito.dev',
    location: 'Tokyo / Remote Worldwide',
    availability: '月40h〜のパートナーシップ歓迎',
    responseTime: '24時間以内に返信',
    heroMessage: '「課題仮説 → 技術選定 → 実装 → オペレーション」まで一緒に走り切ります。まずはお気軽にご相談ください。',
    socials: [
      { label: 'GitHub', url: 'https://github.com/metal-saito' },
      { label: 'Zenn', url: 'https://zenn.dev/' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/' }
    ]
  }
}

export const {
  heroProfile,
  stats,
  skillSets,
  experiences,
  projects,
  impactHighlights,
  certifications,
  contact
} = portfolioData

