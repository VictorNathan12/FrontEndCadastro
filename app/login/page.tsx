import LoginForm from "@/components/LoginForm";

import { loginAction } from "./actions";

export default function LoginPage() {
  return (
    <div className="w-screen h-screen flex-col items-center">
      <LoginForm onSend={loginAction}/>
    </div>
  );
}