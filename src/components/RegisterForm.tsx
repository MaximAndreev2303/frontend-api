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
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<RegisterFormData>({
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  const [registerUser] = useRegisterMutation();

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await registerUser(data).unwrap();
      reset();
      onSuccess();
    } catch (err) {
      const status = (err as { status?: number | string }).status;

      if (status === 409) {
        setError("email", { message: "Цей email вже зареєстрований" });
      } else if (status === "FETCH_ERROR") {
        setError("root", { message: "Немає зв'язку із сервером. Спробуйте ще раз" });
      } else {
        setError("root", { message: "Помилка сервера. Спробуйте пізніше" });
      }
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2>Реєстрація</h2>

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
        {...register("password", {
          required: "Введіть пароль",
          minLength: { value: 6, message: "Пароль має містити мінімум 6 символів" },
        })}
      />
      {errors.password && <p style={{ color: "red" }}>{errors.password.message}</p>}

      {errors.root && <p style={{ color: "red" }}>{errors.root.message}</p>}

      <button type="submit">Зареєструватися</button>
    </form>
  );
}