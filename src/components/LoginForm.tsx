import { useForm } from "react-hook-form";
import { useLoginMutation } from "../api/baseApi";
import "./AuthForm.css";

interface LoginFormData {
  email: string;
  password: string;
}

interface Props {
  onSuccess: () => void;
}

export default function LoginForm({ onSuccess }: Props) {
  const { register, handleSubmit } = useForm<LoginFormData>();
  const [login] = useLoginMutation();

  const onSubmit = async (data: LoginFormData) => {
    const result = await login(data);

    if (result.data) {
      alert("Авторизація успішна!");
      onSuccess();
    } else {
      const error = result.error as { data?: { message?: string } };
      alert(error.data?.message ?? "Помилка авторизації");
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Вхід</h2>

      <input type="email" placeholder="Email" {...register("email")} />
      <input type="password" placeholder="Пароль" {...register("password")} />

      <button type="submit">Увійти</button>
    </form>
  );
}