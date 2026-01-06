"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 模拟提交延迟
    setTimeout(() => {
      console.log("表单提交数据:", formData);
      setSubmitStatus("success");
      setIsSubmitting(false);

      // 重置表单
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });

      // 3秒后重置状态
      setTimeout(() => setSubmitStatus("idle"), 3000);
    }, 1000);
  };

  const contactInfo = [
    {
      title: "邮箱",
      value: "info@business.com",
      icon: "📧",
    },
    {
      title: "电话",
      value: "+86 400-123-4567",
      icon: "📞",
    },
    {
      title: "地址",
      value: "中国浙江省杭州市",
      icon: "📍",
    },
    {
      title: "工作时间",
      value: "周一至周五 9:00-18:00",
      icon: "🕐",
    },
  ];

  return (
    <div className="flex flex-col cyber-grid">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/20 to-background py-16 md:py-24">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl neon-text">
              联系我们
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              我们很乐意听到您的声音，请随时与我们联系
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 md:py-24">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-2 border-primary/30">
                <CardHeader>
                  <CardTitle className="text-2xl neon-text">联系方式</CardTitle>
                  <CardDescription>
                    通过以下方式与我们取得联系
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="text-2xl">{info.icon}</span>
                      <div>
                        <p className="font-medium">{info.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {info.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-2 border-primary/30">
                <CardHeader>
                  <CardTitle className="text-2xl neon-text">发送消息</CardTitle>
                  <CardDescription>
                    填写下面的表单，我们会尽快回复您
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">姓名 *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="请输入您的姓名"
                          className="border-primary/30 focus:border-primary"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">邮箱 *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="your@email.com"
                          className="border-primary/30 focus:border-primary"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">电话</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+86 138-0000-0000"
                          className="border-primary/30 focus:border-primary"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company">公司</Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="您的公司名称"
                          className="border-primary/30 focus:border-primary"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">留言 *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        placeholder="请告诉我们您的需求..."
                        className="border-primary/30 focus:border-primary"
                      />
                    </div>

                    {submitStatus === "success" && (
                      <div className="p-4 rounded-md bg-green-500/20 border border-green-500/50">
                        <p className="text-sm text-green-200">
                          ✓ 感谢您的留言！我们会尽快与您联系。
                        </p>
                      </div>
                    )}

                    {submitStatus === "error" && (
                      <div className="p-4 rounded-md bg-red-500/20 border border-red-500/50">
                        <p className="text-sm text-red-200">
                          ✗ 提交失败，请稍后重试。
                        </p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full neon-glow hover:neon-glow-secondary transition-all"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "提交中..." : "发送消息"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-24 bg-muted/30 backdrop-blur-sm">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl neon-text">
              欢迎来访
            </h2>
            <p className="text-lg text-muted-foreground">
              如果方便，欢迎到我们的办公室进行面对面交流
            </p>
            <div className="aspect-video w-full bg-muted rounded-lg border-2 border-primary/30 flex items-center justify-center">
              <p className="text-muted-foreground">地图区域（可集成百度地图/高德地图）</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
