import { useForm } from "react-hook-form";
import { useRegisterMutation } from "../api/baseApi";
import "./AuthForm.css";

interface RegisterFormData {
  email: string;
  password: string;
}

interface Props {
  onSuccess: () => void;
}

export default function RegisterForm({ onSuccess }: Props) {
  const { register, handleSubmit } = useForm<RegisterFormData>();
  const [registerUser] = useRegisterMutation();

  const onSubmit = async (data: RegisterFormData) => {
    const result = await registerUser(data);

    if (result.data) {
      alert("Реєстрація успішна!");
      onSuccess();
    } else {
      const error = result.error as { data?: { message?: string } };
      alert(error.data?.message ?? "Помилка реєстрації");
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Реєстрація</h2>

      <input type="email" placeholder="Email" {...register("email")} />
      <input type="password" placeholder="Пароль" {...register("password")} />

      <button type="submit">Зареєструватися</button>
    </form>
  );
}