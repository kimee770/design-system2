import Image from "next/image"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <Card className={cn("w-full rounded-md", className)} {...props}>
      <CardHeader className="px-4 text-center">
        <CardTitle className="w-full text-center text-xl font-bold">
          로그인
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form>
          <FieldGroup>
            <Field className="gap-2">
              <Button className="gap-1" variant="outline" type="button">
                <Image
                  data-icon="inline-start"
                  src="/figma/login/google.svg"
                  alt=""
                  width={16}
                  height={16}
                />
                구글계정으로 로그인
              </Button>
              <Button className="gap-1" variant="outline" type="button">
                <Image
                  data-icon="inline-start"
                  src="/figma/login/kakao.svg"
                  alt=""
                  width={16}
                  height={16}
                />
                카카오 로그인
              </Button>
              <Button className="gap-1" variant="outline" type="button">
                <Image
                  data-icon="inline-start"
                  src="/figma/login/naver.svg"
                  alt=""
                  width={16}
                  height={16}
                />
                네이버로 로그인
              </Button>
            </Field>

            <FieldSeparator className="text-xs *:data-[slot=field-separator-content]:bg-card">
              또는 이메일로 로그인하기
            </FieldSeparator>

            <Field className="gap-2">
              <FieldLabel htmlFor="login-email">이메일</FieldLabel>
              <Input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </Field>

            <Field className="gap-2">
              <div className="flex items-center gap-2">
                <FieldLabel className="flex-1" htmlFor="login-password">
                  비밀번호
                </FieldLabel>
                <a
                  href="#"
                  className="ml-auto text-sm font-normal underline-offset-4 hover:underline"
                >
                  비밀번호를 잊으셨나요?
                </a>
              </div>
              <Input
                id="login-password"
                type="password"
                autoComplete="current-password"
                required
              />
            </Field>

            <Field>
              <Button type="submit">로그인하기</Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="justify-center">
        <FieldDescription className="text-center text-card-foreground">
          아직 계정이 없으신가요? <a href="/sign-up">회원가입</a>
        </FieldDescription>
      </CardFooter>
    </Card>
  )
}
