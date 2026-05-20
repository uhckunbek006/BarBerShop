import { useStore } from '../store/useStore';
import { dictionaries } from './dictionaries';

export const useTranslation = () => {
  const language = useStore((state) => state.language);
  const t = dictionaries[language];
  return { t, language };
};
