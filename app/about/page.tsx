import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const values = [
  {
    title: "客户至上",
    description: "始终以客户需求为中心，提供超出期望的服务",
    icon: "❤️",
  },
  {
    title: "诚信为本",
    description: "坚持诚信经营，与客户建立长期信任关系",
    icon: "🤝",
  },
  {
    title: "追求卓越",
    description: "不断追求卓越品质，持续改进和优化服务",
    icon: "⭐",
  },
  {
    title: "创新驱动",
    description: "鼓励创新思维，引领行业发展趋势",
    icon: "💡",
  },
];

const team = [
  {
    name: "张总",
    role: "首席执行官",
    description: "拥有15年行业经验，致力于为客户提供最优质的服务",
  },
  {
    name: "李经理",
    role: "技术总监",
    description: "资深技术专家，带领团队完成多个大型项目",
  },
  {
    name: "王主管",
    role: "运营总监",
    description: "专业的运营管理经验，确保服务高效运转",
  },
  {
    name: "赵顾问",
    role: "首席顾问",
    description: "行业资深顾问，为众多企业提供专业咨询",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col cyber-grid">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/20 to-background py-16 md:py-24">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl neon-text">
              关于我们
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              了解我们的故事、使命和团队
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl neon-text">
              我们的故事
            </h2>
            <div className="prose prose-muted max-w-none text-muted-foreground space-y-4">
              <p className="text-lg">
                我们成立于2015年，是一家专注于提供专业业务解决方案的服务型企业。
                多年来，我们始终坚持以客户为中心的服务理念，为众多企业提供了优质的服务。
              </p>
              <p className="text-lg">
                凭借专业的团队、丰富的经验和创新的思维，我们已发展成为行业内的知名品牌，
                赢得了客户的广泛认可和好评。
              </p>
              <p className="text-lg">
                展望未来，我们将继续秉持初心，不断提升服务质量，
                为客户创造更大的价值。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24 bg-muted/30 backdrop-blur-sm">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl neon-text">
              我们的价值观
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              这些价值观指导着我们的每一个决策和行动
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center border-2 border-primary/30 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 group"
              >
                <CardHeader>
                  <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center text-4xl mx-auto mb-4 group-hover:bg-primary/30 transition-colors">
                    {value.icon}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {value.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 md:py-24">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl neon-text">
              我们的团队
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              专业、敬业、富有创新精神的团队成员
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <Card
                key={index}
                className="text-center border-2 border-primary/30 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 group"
              >
                <CardHeader>
                  <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-5xl mx-auto mb-4 group-hover:from-primary/30 group-hover:to-secondary/30 transition-all">
                    👤
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {member.name}
                  </CardTitle>
                  <p className="text-sm text-primary font-medium">{member.role}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-muted/30 backdrop-blur-sm">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl neon-text">
              加入我们
            </h2>
            <p className="text-lg text-muted-foreground">
              如果您对我们的服务感兴趣，欢迎随时联系我们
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
                <Link href="/products">了解服务</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
