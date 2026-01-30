import React, { useState } from 'react';
import { X, Mail, Link } from 'lucide-react';
import { translations, Language } from '../translations';

interface InviteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInvite: (email: string) => void;
  language: Language;
}

const InviteModal: React.FC<InviteModalProps> = ({ isOpen, onClose, onInvite, language }) => {
  const [email, setEmail] = useState('');
  const [copied, setCopied] = useState(false);
  const t = translations[language];

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      onInvite(email);
      setEmail('');
      onClose();
    }
  };

  const copyLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">{t.modal.inviteTitle}</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">{t.modal.emailLabel}</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  placeholder="colleague@example.com"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition shadow-sm"
              >
                {t.modal.send}
              </button>
            </div>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-2 text-sm text-gray-500">{t.modal.orShare}</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center gap-2 text-sm text-gray-600 overflow-hidden">
              <Link className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">https://godo.app/invite/p/98s7df</span>
            </div>
            <button
              onClick={copyLink}
              className="ml-2 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition"
            >
              {copied ? t.modal.copied : t.modal.copy}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InviteModal;