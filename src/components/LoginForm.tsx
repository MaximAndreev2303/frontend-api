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
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<LoginFormData>({
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  const [loginUser] = useLoginMutation();

  const onSubmit = async (data: LoginFormData) => {
    try {
      await loginUser(data).unwrap();
      reset();
      onSuccess();
    } catch (err) {
      const status = (err as { status?: number | string }).status;

      if (status === 401) {
        setError("root", { message: "Невірний email або пароль" });
      } else if (status === "FETCH_ERROR") {
        setError("root", { message: "Немає зв'язку із сервером. Спробуйте ще раз" });
      } else {
        setError("root", { message: "Помилка сервера. Спробуйте пізніше" });
      }
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2>Вхід</h2>

      <input
        type="email"
        placeholder="Email"
        {...register("email", {
          required: "Введіть email",
          pattern: {
            value: /^\S+@\S+\.\S+$/,
            message: "Невірний формат email",
          },
        })}
      />
      {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}

      <input
        type="password"
        placeholder="Пароль"
        {...register("password", { required: "Введіть пароль" })}
      />
      {errors.password && <p style={{ color: "red" }}>{errors.password.message}</p>}

      {errors.root && <p style={{ color: "red" }}>{errors.root.message}</p>}

      <button type="submit">Увійти</button>
    </form>
  );
}