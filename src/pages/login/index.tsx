import { useState } from 'react';
import { Button, Input, Form, Select } from 'antd';
import { ArrowLeftOutlined, UserOutlined } from '@ant-design/icons';
import { useUser } from '../../shared/hooks/useUser';
import { useNavigate } from 'react-router-dom';
import logo from '../../shared/assets/LOGOTYPE – BILETICK.svg';
import google from '../../shared/assets/icons8-google.svg';
import facebook from '../../shared/assets/icons8-facebook (2).svg';


const { Option } = Select;

interface LoginFormValues {
  phone: string;
  email?: string;
}

const Login = () => {
  const [form] = Form.useForm<LoginFormValues>();
  const { login } = useUser();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: LoginFormValues) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const userData = {
        id: '1',
        name: 'User',
        phone: values.phone,
        email: values.email
      };

      login(userData);
      navigate('/');
    } catch {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  // Uzbekistan flag component
  const UzbekistanFlag = () => (
    <div className="w-6 h-6 mr-2 flex-shrink-0">
      <div className="w-full h-full bg-green-500 rounded-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1/3 bg-blue-500"></div>
        <div className="absolute top-1/3 left-0 w-full h-1/3 bg-white"></div>
        <div className="absolute top-2/3 left-0 w-full h-1/3 bg-green-500"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-2 h-2 bg-white rounded-full"></div>
          <div className="absolute top-0 left-0 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute top-0 right-0 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute bottom-0 right-0 w-1 h-1 bg-white rounded-full"></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="login-page text-black dark:bg-black dark:text-white pr-4 pl-4">
      {/* Header */}
      <div className="flex justify-between items-center p-6">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img
            src={logo}
            className="w-25 h-25"
          />

        </div>

        {/* Language and Profile */}
        <div className="flex items-center space-x-4 gap-6">
          <Select
            defaultValue="ru"
            style={{ width: 80 }}
            className="bg-gray-800 "
          >
            <Option value="ru">
              <div className="flex items-center ">
                <span>Ру</span>
              </div>
            </Option>
            <Option value="uz">
              <div className="flex items-center ">
                <span>Уз</span>
              </div>
            </Option>
          </Select>

          <div className="flex items-center space-x-2 text-red-500 cursor-pointer">
            <UserOutlined className="text-lg" />
            <span className="text-sm">Профиль</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex justify-center items-center min-h-[calc(100vh-120px)] px-8">
        <div className="w-full max-w-md">
          {/* Back Button */}
          <button
            onClick={handleBack}
            className="mb-8 p-2 rounded-lg text-gray-500 hover:text-gray-900 dark:hover:bg-gray-500 dark:text-amber-50 dark:bg-gray-800 transition-colors"
          >
            <ArrowLeftOutlined className="text-red-500 text-lg" />
          </button>

          {/* Title */}
          <div className=" dark:text-gray-300 text-center mb-2 !text-3xl">
            Регистрация
          </div>

          <div className="dark:text-gray-500 text-center block mb-8 text-base">
            Введите номер телефона для того чтобы войти или пройти регистрацию
          </div>


          {/* Form */}
          <Form
            form={form}
            onFinish={onFinish}
            layout="vertical"
            className="space-y-6"
          >
            {/* Phone Input */}
            <Form.Item className=''
              name="phone"
              rules={[
                { required: true, message: 'Введите номер телефона' },
                { pattern: /^\+998\s\d{2}\s\d{3}-\d{2}-\d{2}$/, message: 'Неверный формат номера' }
              ]}
            >
              <Input
                size="large"
                placeholder="+998 88 800-90-00"
                prefix={<UzbekistanFlag />}
                className="bg-gray-100 border-gray-400 dark:text-white h-12 text-lg"
                style={{
                  backgroundColor: '#1f2935',
                  borderColor: '#4b5563',
                  color: 'white'
                }}
              />
            </Form.Item>

            {/* Email Input */}
            <Form.Item
              name="email"
              rules={[
                { type: 'email', message: 'Неверный формат email' }
              ]}
            >
              <Input
                size="large"
                placeholder ="Email (необязательно)"
                className="bg-gray-500 border-gray-600 text-white h-12 text-lg"
                style={{
                  backgroundColor: '#1f2937',
                  borderColor: '#4b5563',
                  color: 'white'
                }}
              />
            </Form.Item>

            {/* Registration Button */}
            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={loading}
                className="w-full h-12 bg-red-600 border-red-600 hover:border-red-700 text-lg font-medium"
                style={{
                  backgroundColor: '#dc2626',
                  borderColor: '#dc2626'
                }}
              >
                Регистрация
              </Button>
            </Form.Item>
          </Form>

          {/* Divider */}
          <div className="text-center my-6">
            <p className="dark:text-gray-500 text-gray-500">или</p>
          </div>

          {/* Social Login */}
          <div className="flex w-full gap-4">
            <Button
              size="large"
              className="flex-1 h-12 bg-gray-800 border-gray-600 hover:bg-gray-700 hover:border-gray-500 text-white flex items-center justify-center gap-2"
              style={{
                backgroundColor: '#1f2937',
                borderColor: '#4b5563'
              }}
            >
              <img src={facebook} alt="Facebook" className="w-5 h-5" />
              <span className="text-white hover:text-blue-500">Facebook</span>
            </Button>

            <Button
              size="large"
              className="flex-1 h-12 bg-gray-800 border-gray-600 hover:bg-gray-700 hover:border-gray-500 text-white flex items-center justify-center gap-2"
              style={{
                backgroundColor: '#1f2937',
                borderColor: '#4b5563'
              }}
            >
              <img src={google} alt="Google" className="w-5 h-5" />
              <span className="text-white hover:text-blue-500">Google</span>
            </Button>
          </div>

          {/* Footer Text */}
          <div className="text-center mt-8">
            <p className="text-gray-500 text-sm">
              Нажимая на кнопку "Регистрация" Вы соглашаетесь с{' '}
              <span className="text-red-500 cursor-pointer hover:text-red-400">
                "Универсальным договором"
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;