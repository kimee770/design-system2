import Link from "next/link"
import {
  ArrowUpRightIcon,
  MonitorIcon,
  SmartphoneIcon,
} from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const screens = [
  {
    title: "로그인",
    description: "이메일과 소셜 계정으로 로그인하는 화면",
    href: "/login",
  },
  {
    title: "회원가입",
    description: "이메일과 소셜 계정으로 가입하는 화면",
    href: "/sign-up",
  },
  {
    title: "대시보드",
    description: "사이드바를 사용하는 기본 대시보드 화면",
    href: "/dashboard",
  },
  {
    title: "가이드 문서",
    description: "Typeset 스타일을 적용한 문서 화면",
    href: "/docs",
  },
]

export default function UiPage() {
  return (
    <main className="min-h-svh bg-muted px-6 py-10 md:px-10 md:py-16">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10">
        <header className="flex flex-col gap-2">
          <p className="text-sm font-medium text-primary">design spot</p>
          <h1 className="text-3xl font-bold tracking-tight">UI 화면 목록</h1>
          <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
            현재 만들어진 주요 화면을 한곳에서 확인하고 바로 열어볼 수
            있습니다.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-2" aria-label="UI 화면">
          {screens.map((screen) => (
            <Card key={screen.href}>
              <Tabs defaultValue="desktop" className="gap-6">
                <CardHeader>
                  <CardTitle>{screen.title}</CardTitle>
                  <CardDescription>{screen.description}</CardDescription>
                  <CardAction>
                    <TabsList aria-label={`${screen.title} 미리보기 크기`}>
                      <TabsTrigger value="desktop">
                        <MonitorIcon data-icon="inline-start" />
                        Desktop
                      </TabsTrigger>
                      <TabsTrigger value="mobile">
                        <SmartphoneIcon data-icon="inline-start" />
                        Mobile
                      </TabsTrigger>
                    </TabsList>
                  </CardAction>
                </CardHeader>

                <CardContent>
                  <TabsContent value="desktop">
                    <div className="aspect-video overflow-hidden rounded-md border bg-background">
                      <iframe
                        className="pointer-events-none size-[200%] origin-top-left scale-50 border-0 bg-background"
                        src={screen.href}
                        title={`${screen.title} 데스크톱 화면 미리보기`}
                        loading="lazy"
                        tabIndex={-1}
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="mobile">
                    <div className="flex aspect-video items-center justify-center overflow-hidden rounded-md border bg-muted">
                      <div className="h-[304px] w-[140px] overflow-hidden rounded-md border bg-background shadow-sm">
                        <iframe
                          className="pointer-events-none h-[844px] w-[390px] origin-top-left scale-[0.36] border-0 bg-background"
                          src={screen.href}
                          title={`${screen.title} 모바일 화면 미리보기`}
                          loading="lazy"
                          tabIndex={-1}
                        />
                      </div>
                    </div>
                  </TabsContent>
                </CardContent>

                <CardFooter className="justify-between gap-4">
                  <code className="truncate text-xs text-muted-foreground">
                    {screen.href}
                  </code>
                  <Link
                    href={screen.href}
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                    })}
                  >
                    화면 열기
                    <ArrowUpRightIcon data-icon="inline-end" />
                  </Link>
                </CardFooter>
              </Tabs>
            </Card>
          ))}
        </section>
      </div>
    </main>
  )
}
