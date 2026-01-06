import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const products = [
  {
    title: "企业咨询",
    description: "为企业提供专业的战略咨询和管理优化服务，助力企业实现可持续发展。",
    icon: "💼",
    features: [
      "战略规划与执行",
      "业务流程优化",
      "组织架构设计",
      "绩效管理体系"
    ],
  },
  {
    title: "技术开发",
    description: "提供全方位的技术开发服务，从网站建设到移动应用，满足您的数字化需求。",
    icon: "💻",
    features: [
      "网站开发与建设",
      "移动应用开发",
      "系统集成",
      "技术维护支持"
    ],
  },
  {
    title: "数字营销",
    description: "通过精准的数字营销策略，帮助您的品牌在竞争激烈的市场中脱颖而出。",
    icon: "📱",
    features: [
      "搜索引擎优化",
      "社交媒体运营",
      "内容营销策略",
      "数据分析报告"
    ],
  },
  {
    title: "培训服务",
    description: "提供专业的企业培训服务，提升团队技能和综合素质。",
    icon: "📚",
    features: [
      "管理技能培训",
      "专业技术培训",
      "团队建设活动",
      "定制化培训方案"
    ],
  },
  {
    title: "财务咨询",
    description: "专业的财务咨询服务，帮助您优化财务管理，提升盈利能力。",
    icon: "📊",
    features: [
      "财务规划",
      "税务筹划",
      "成本控制",
      "投资分析"
    ],
  },
  {
    title: "法律咨询",
    description: "提供专业的法律咨询服务，保护您的合法权益。",
    icon: "⚖️",
    features: [
      "合同审查",
      "合规咨询",
      "知识产权保护",
      "纠纷解决"
    ],
  },
];

export default function ProductsPage() {
  return (
    <div className="flex flex-col cyber-grid">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/20 to-background py-16 md:py-24">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl neon-text">
              产品与服务
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              我们提供全方位的业务解决方案，满足您的各种需求
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <Link href="/contact" key={index}>
                <Card className="flex flex-col h-full border-2 border-primary/30 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 hover:scale-105 cursor-pointer group">
                  <CardHeader>
                    <div className="h-16 w-16 rounded-lg bg-primary/20 flex items-center justify-center text-4xl mb-4 group-hover:bg-primary/30 transition-colors">
                      {product.icon}
                    </div>
                    <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                      {product.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {product.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-2">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-primary mt-1">✓</span>
                          <span className="text-sm text-muted-foreground">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-muted/30 backdrop-blur-sm">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl neon-text">
              需要定制化服务？
            </h2>
            <p className="text-lg text-muted-foreground">
              联系我们，获取专属的定制化解决方案
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="text-base neon-glow hover:neon-glow-secondary transition-all"
              >
                <Link href="/contact">联系我们</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-base border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Link href="/">返回首页</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
