import React, { useState } from 'react';
import { User } from '../types';
import { usersAPI } from '../api';
import { UserCircle, CheckCircle2, AlertCircle } from 'lucide-react';

interface ProfilePageProps {
  currentUser: User;
  onUpdateUser: (user: User) => void;
}

const validatePassword = (password: string): string | null => {
  if (password.length < 8) {
    return 'La contraseña debe tener al menos 8 caracteres';
  }
  const hasNumber = /\d.*\d/.test(password);
  if (!hasNumber) {
    return 'La contraseña debe contener al menos 2 números';
  }
  const hasUppercase = /[A-Z]/.test(password);
  if (!hasUppercase) {
    return 'La contraseña debe contener al menos una letra mayúscula';
  }
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  if (!hasSpecial) {
    return 'La contraseña debe contener al menos un caracter especial (!@#$%^&*(),.?":{}|<>)';
  }
  return null;
};

export default function ProfilePage({ currentUser, onUpdateUser }: ProfilePageProps) {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handleSave = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const updateData: any = { name, email };
      
      if (newPassword) {
        if (newPassword !== confirmPassword) {
          throw new Error('Las nuevas contraseñas no coinciden');
        }
        const passwordError = validatePassword(newPassword);
        if (passwordError) {
          throw new Error(passwordError);
        }
        updateData.currentPassword = currentPassword;
        updateData.newPassword = newPassword;
      }

      const updatedUser = await usersAPI.update(currentUser.id, updateData);
      onUpdateUser(updatedUser);
      setMessage({ text: 'Perfil actualizado exitosamente', type: 'success' });
      
      if (newPassword) {
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err: any) {
      setMessage({ text: err.message || 'Error al actualizar el perfil', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 overflow-auto p-6 bg-white">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-200">
          <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
            {currentUser.avatar ? (
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <UserCircle size={40} className="text-gray-400" />
            )}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{currentUser.name}</h1>
            <p className="text-sm text-gray-500">{currentUser.email}</p>
          </div>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-lg flex items-center gap-2 ${
            message.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' :
            'bg-red-50 border border-red-200 text-red-700'
          }`}>
            {message.type === 'success' ? 
              <CheckCircle2 size={20} /> : 
              <AlertCircle size={20} />
            }
            <span>{message.text}</span>
          </div>
        )}

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre completo
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Cambiar contraseña</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contraseña actual
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ingresa tu contraseña actual"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nueva contraseña
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ingresa tu nueva contraseña"
                />
                {newPassword && (
                  <div className="mt-2 text-sm">
                    {validatePassword(newPassword) ? (
                      <span className="text-red-600">{validatePassword(newPassword)}</span>
                    ) : (
                      <span className="text-green-600 flex items-center gap-1">
                        <CheckCircle2 size={16} />
                        Contraseña válida
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirmar nueva contraseña
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Vuelve a ingresar la nueva contraseña"
                />
                {confirmPassword && newPassword && (
                  <div className="mt-2 text-sm">
                    {newPassword !== confirmPassword ? (
                      <span className="text-red-600">Las contraseñas no coinciden</span>
                    ) : (
                      <span className="text-green-600 flex items-center gap-1">
                        <CheckCircle2 size={16} />
                        Contraseñas coinciden
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={handleSave}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              {loading ? 'Guardando...' : 'Guardar cambios'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
