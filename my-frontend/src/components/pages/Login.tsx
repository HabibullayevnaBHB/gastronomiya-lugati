// src/pages/Login.tsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

const loginSchema = z.object({
  phone: z.string().min(11, 'Telefon raqami to‘liq kiritilishi kerak'),
  password: z.string().min(4, 'Parol kamida 4 belgidan iborat bo‘lishi kerak'),
});

type LoginData = z.infer<typeof loginSchema>;

const Login: React.FC = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  });

  const phoneValue = watch('phone'); // react-hook-formdagi qiymatni olish

  const onSubmit = (data: LoginData) => {
    if (data.phone === '998979366004' && data.password === 'admin123') {
      login();
      navigate('/dictionary');
    } else {
      alert('Telefon raqami yoki parol noto‘g‘ri!');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gray-100">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
        <h2 className="mb-4 text-xl font-semibold text-center">Tizimga kirish</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Telefon raqami</label>
            <PhoneInput
              country={'uz'}
              value={phoneValue || ''}
              onChange={(value) => setValue('phone', value)}
              inputClass="w-full"
              inputStyle={{ width: '100%' }}
              enableSearch={true}
              searchPlaceholder="Mamlakat nomini qidiring..."
            />
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">Parol</label>
            <input
              type="password"
              {...register('password')}
              className="w-full px-3 py-2 border rounded"
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 text-white bg-green-600 rounded hover:bg-green-700"
          >
            Kirish
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
