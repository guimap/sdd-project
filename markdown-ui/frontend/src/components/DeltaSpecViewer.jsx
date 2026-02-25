import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DeltaSpecViewer = ({ spec }) => {
  const [content, setContent] = useState(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await axios.get(`/api/files/${spec.path}`);
        if (!mounted) return;
        setContent(res.data?.content || res.data || '');
      } catch (err) {
        setContent('Erro ao carregar spec');
      }
    };
    load();
    return () => { mounted = false; };
  }, [spec.path]);

  return (
    <div className="delta-spec">
      <div className="spec-name">{spec.name}</div>
      <pre className="spec-content">{content || 'Carregando...'}</pre>
    </div>
  );
};

export default DeltaSpecViewer;
