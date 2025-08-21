import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Phone, FileText, Megaphone, HelpCircle, Film, Ticket, Music2, Dumbbell } from 'lucide-react';
import emblem from '../../shared/assets/EMBLEM.svg';
import appstore from '../../shared/assets/image 7.svg'
import playmarket from '../../shared/assets/image 8.svg'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white p-4">
      <div className="container mx-auto pr-4 pl-4 max-w-7xl  p-12 md:p-10">
        <div className="grid grid-cols-1 gap-15 md:grid-cols-4">
          <div className="space-y-1">
            <img src={emblem} alt="" className="w-10 h-10" />
            <div className="space-y-2">
              <a href="#" className="rounded-md px-1 py-1 text-left text-sm">
                <img src={appstore} alt="" />
              </a>
              <a href="#" className="rounded-md px-1 py-1 text-left text-sm">
                <img src={playmarket} alt="" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-base font-semibold">О нас</h4>
            <ul className="space-y-5 text-sm text-gray-300">
              <li>
                <Link to="#" className="flex items-center gap-2 hover:text-red-500">
                  <FileText size={16} className="text-red-500" /> Публичная оферта
                </Link>
              </li>
              <li>
                <Link to="#" className="flex items-center gap-2 hover:text-red-500">
                  <Megaphone size={16} className="text-red-500" /> Реклама
                </Link>
              </li>
              <li>
                <Link to="#" className="flex items-center gap-2 hover:text-red-500">
                  <HelpCircle size={16} className="text-red-500" /> F.A.Q
                </Link>
              </li>
              <li>
                <Link to="#" className="flex items-center gap-2 hover:text-red-500">
                  <Phone size={16} className="text-red-500" /> Контакты
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-base font-semibold">Категории</h4>
            <ul className="space-y-5 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <Film size={16} className="text-red-500" /> Кино
              </li>
              <li className="flex items-center gap-2">
                <Ticket size={16} className="text-red-500" /> Театр
              </li>
              <li className="flex items-center gap-2">
                <Music2 size={16} className="text-red-500" /> Концерты
              </li>
              <li className="flex items-center gap-2">
                <Dumbbell size={16} className="text-red-500" /> Спорт
              </li>
            </ul>
          </div>

          <div className="space-y-10">
            <div>
              <h4 className="mb-2 text-base font-semibold">Связаться с нами</h4>
              <a href="tel:+998958973338" className="text-red-500">+998 (95) 897-33-38</a>
            </div>
            <div>
              <h4 className="mb-2 text-base font-semibold">Социальные сети</h4>
              <div className="flex items-center gap-4 text-red-500">
                <a href="#" aria-label="Instagram" className="hover:opacity-80"><Instagram /></a>
                <a href="#" aria-label="Facebook" className="hover:opacity-80"><Facebook /></a>
                <a href="#" aria-label="YouTube" className="hover:opacity-80"><Youtube /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;