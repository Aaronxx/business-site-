import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "专业团队",
    description: "拥有多年行业经验的专业团队，为您提供最优质的服务",
    icon: "👥",
  },
  {
    title: "优质服务",
    description: "以客户为中心，提供定制化的解决方案",
    icon: "⭐",
  },
  {
    title: "快速响应",
    description: "7×24小时客服支持，随时为您解答疑问",
    icon: "⚡",
  },
  {
    title: "价格透明",
    description: "公开透明的价格体系，让您消费更放心",
    icon: "💰",
  },
  {
    title: "安全保障",
    description: "采用最新的安全技术，保护您的数据安全",
    icon: "🔒",
  },
  {
    title: "持续创新",
    description: "不断投入研发，引领行业发展趋势",
    icon: "🚀",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col cyber-grid">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/20 via-background to-background py-24 md:py-32">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="space-y-4 max-w-4xl">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl glitch-hover">
                专业<span className="text-primary neon-text">业务解决方案</span>
              </h1>
              <p className="text-lg text-muted-foreground sm:text-xl md:text-2xl max-w-2xl mx-auto">
                我们致力于为企业和个人提供优质的业务解决方案，助力您的业务增长
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button
                asChild
                size="lg"
                className="text-base neon-glow hover:neon-glow-secondary transition-all"
              >
                <Link href="/contact">立即咨询</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-base border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Link href="/products">了解更多</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl neon-text">
              为什么选择我们
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              我们致力于为客户提供最优质的服务和解决方案
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Link href="/products" key={index}>
                <Card className="h-full border-2 border-primary/30 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 hover:scale-105 cursor-pointer group">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center text-2xl mb-2 group-hover:bg-primary/30 transition-colors">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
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
              准备开始了吗？
            </h2>
            <p className="text-lg text-muted-foreground">
              立即联系我们，获取免费的专业咨询和定制化解决方案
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
                <Link href="/about">了解更多</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
