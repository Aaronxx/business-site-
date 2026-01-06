import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-primary/30 bg-muted/30 backdrop-blur-sm">
      <div className="container px-4 py-12 md:py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center neon-glow">
                <span className="text-primary-foreground font-bold text-lg">B</span>
              </div>
              <span className="font-bold text-lg neon-text">BusinessSite</span>
            </div>
            <p className="text-sm text-muted-foreground">
              专业的业务解决方案提供商，致力于为客户提供优质的服务。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-3">快速链接</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  首页
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">
                  产品服务
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  关于我们
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  联系我们
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-3">联系方式</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>邮箱: info@business.com</li>
              <li>电话: +86 400-123-4567</li>
              <li>地址: 中国浙江省杭州市</li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold mb-3">关注我们</h3>
            <p className="text-sm text-muted-foreground">
              关注我们的社交媒体，获取最新动态
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-primary/20 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} BusinessSite. 保留所有权利。</p>
        </div>
      </div>
    </footer>
  );
}
