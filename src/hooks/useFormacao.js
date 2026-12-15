import { useCallback, useEffect, useState } from "react";
import { api } from "@/api/apiClient";
import { useAuth } from "@/lib/AuthContext";

/* O que a Rede já publicou (cursos próprios, mentorias abertas). Falha de rede
   não derruba a página: os cursos do governo continuam aparecendo. */
export function useInicioFormacao() {
  const [dados, setDados] = useState({ carregando: true, cursos: [], mentorias_abertas: false });
  useEffect(() => {
    let vivo = true;
    api.formacao.inicio()
      .then((d) => vivo && setDados({ ...d, carregando: false }))
      .catch(() => vivo && setDados({ carregando: false, cursos: [], mentorias_abertas: false }));
    return () => { vivo = false; };
  }, []);
  return dados;
}

/* A sala de quem está com a conta aberta. `sala` é null enquanto carrega ou sem login. */
export function useSala() {
  const { isAuthenticated, isLoadingAuth } = useAuth();
  const [sala, setSala] = useState(null);
  const [erro, setErro] = useState("");
  const carregar = useCallback(() => {
    setErro("");
    return api.formacao.sala().then(setSala).catch((e) => setErro(e.message));
  }, []);
  useEffect(() => { if (isAuthenticated) carregar(); }, [isAuthenticated, carregar]);
  return { sala, setSala, erro, carregar, logada: isAuthenticated, conferindo: isLoadingAuth };
}
