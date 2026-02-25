import React, { useEffect, useState } from 'react';
import { useApi } from '../context/ApiContext';
import ChangesetDetails from './ChangesetDetails';
import FullWidthViewer from './FullWidthViewer';
import '../styles/ChangesetViewer.css';

const ChangesetBrowser = () => {
  const { changes, fetchChanges, loadingChanges, errorChanges } = useApi();
  const [showDetail, setShowDetail] = useState(false);
  const [selectedChangeId, setSelectedChangeId] = useState(null);

  useEffect(() => {
    fetchChanges();
  }, []);

  const handleSelectChange = (changeId) => {
    setSelectedChangeId(changeId);
    setShowDetail(true);
  };

  const handleBackFromDetail = () => {
    setShowDetail(false);
  };

  // Componente de lista
  const ListComponent = (
    <div className="changeset-browser">
      <div className="changes-list">
        <div className="changes-header">Changes</div>
        {loadingChanges && <div className="muted">Carregando...</div>}
        {errorChanges && <div className="error">{errorChanges}</div>}
        {!loadingChanges && !errorChanges && (
          <ul>
            {changes.map(c => (
              <li key={c.id} onClick={() => handleSelectChange(c.id)} className="cursor-pointer">
                <div className="c-title">{c.metadata?.title || c.name}</div>
                <div className="c-meta">{c.status} • {c.taskCount} tasks</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );

  // Componente de detalhe
  const DetailComponent = selectedChangeId && changes.find(c => c.id === selectedChangeId) ? (
    <ChangesetDetails changeId={selectedChangeId} />
  ) : null;

  return (
    <FullWidthViewer
      showDetail={showDetail}
      onBack={handleBackFromDetail}
      ListComponent={ListComponent}
      DetailComponent={DetailComponent}
      breadcrumbTitle={selectedChangeId ? `Changes > ${selectedChangeId}` : ''}
    />
  );
};

export default ChangesetBrowser;
