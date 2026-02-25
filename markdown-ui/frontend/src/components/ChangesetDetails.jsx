import React, { useEffect } from 'react';
import { useApi } from '../context/ApiContext';
import DeltaSpecViewer from './DeltaSpecViewer';

const ChangesetDetails = ({ changeId }) => {
  const { fetchChangeDetail, changeDetail, loadingChanges, errorChanges } = useApi();

  useEffect(() => {
    if (changeId) fetchChangeDetail(changeId);
  }, [changeId]);

  if (loadingChanges) return <div>Carregando detalhe...</div>;
  if (errorChanges) return <div className="error">{errorChanges}</div>;
  if (!changeDetail || changeDetail.id !== changeId) return <div className="muted">Detalhe não disponível</div>;

  return (
    <div className="changeset-details">
      <h3>{changeDetail.metadata?.title || changeDetail.name}</h3>
      <p className="summary">{changeDetail.metadata?.summary}</p>
      <div className="meta">Status: {changeDetail.status} • Tasks: {changeDetail.taskCount}</div>

      <div className="specs">
        <h4>Delta Specs</h4>
        {changeDetail.specs && changeDetail.specs.length > 0 ? (
          changeDetail.specs.map(s => (
            <DeltaSpecViewer key={s.path} spec={s} />
          ))
        ) : (
          <div className="muted">Nenhuma delta spec encontrada</div>
        )}
      </div>
    </div>
  );
};

export default ChangesetDetails;
