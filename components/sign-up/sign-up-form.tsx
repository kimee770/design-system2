import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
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
import { FcGoogle } from "react-icons/fc"
import { SiKakaotalk, SiNaver } from "react-icons/si"

export function SignUpForm() {
  return (
    <Card className="overflow-hidden p-0">
      <CardContent className="grid p-0 md:grid-cols-2">
        <form className="p-6 md:p-8">
          <FieldGroup>
            <CardHeader className="p-0 text-center">
              <CardTitle className="text-2xl">디자인 스팟에 합류하세요</CardTitle>
              <CardDescription>
                디자이너를 위한 영감 가득한 장소를 지도에서 만나보세요.
              </CardDescription>
            </CardHeader>

            <Field>
              <FieldLabel htmlFor="sign-up-email">이메일</FieldLabel>
              <Input
                id="sign-up-email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="sign-up-password">비밀번호</FieldLabel>
              <Input id="sign-up-password" type="password" required />
              <FieldDescription>
                영문, 숫자, 특수문자를 포함해 8자 이상으로 설정해 주세요.
              </FieldDescription>
            </Field>

            <Field>
              <FieldLabel htmlFor="sign-up-password-confirm">
                비밀번호 확인
              </FieldLabel>
              <Input id="sign-up-password-confirm" type="password" required />
            </Field>

            <Field>
              <Button type="submit">이메일로 가입하기</Button>
            </Field>

            <FieldSeparator>또는 간편하게 시작하기</FieldSeparator>

            <Field className="grid grid-cols-3 gap-4">
              <Button variant="outline" type="button">
                <FcGoogle data-icon="inline-start" />
                Google
              </Button>
              <Button variant="outline" type="button">
                <SiKakaotalk data-icon="inline-start" />
                카카오
              </Button>
              <Button variant="outline" type="button">
                <SiNaver data-icon="inline-start" />
                네이버
              </Button>
            </Field>

            <FieldDescription className="text-center">
              이미 계정이 있나요? <a href="/login">로그인</a>
            </FieldDescription>
          </FieldGroup>
        </form>

        <div aria-hidden="true" className="hidden bg-muted md:block" />
      </CardContent>
    </Card>
  )
}
