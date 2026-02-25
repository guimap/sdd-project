import React from 'react';
import './FullWidthViewer.css';

/**
 * FullWidthViewer - Componente wrapper que alterna entre modo lista e modo detalhe
 * 
 * Props:
 * - showDetail (boolean): controla se está em modo detalhe
 * - onBack (function): callback ao clicar "Voltar"
 * - ListComponent (JSX): componente renderizado em modo lista
 * - DetailComponent (JSX): componente renderizado em modo detalhe
 * - breadcrumbTitle (string): título para breadcrumb (ex: "Changes > tasks-monitor-ui")
 */
const FullWidthViewer = ({
  showDetail = false,
  onBack,
  ListComponent,
  DetailComponent,
  breadcrumbTitle = 'Detalhe'
}) => {
  // Handler para tecla ESC retornar à lista
  React.useEffect(() => {
    if (!showDetail) return;
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onBack?.();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showDetail, onBack]);

  return (
    <div className="full-width-viewer">
      {/* Modo lista */}
      <div className={`viewer-section viewer-list ${showDetail ? 'viewer-hidden' : ''}`}>
        {ListComponent}
      </div>

      {/* Modo detalhe */}
      <div className={`viewer-section viewer-detail ${showDetail ? '' : 'viewer-hidden'}`}>
        {/* Barra de navegação com botão "Voltar" e breadcrumb */}
        {showDetail && (
          <div className="detail-header">
            <button
              className="btn-back"
              onClick={onBack}
              aria-label="Voltar para lista"
              title="Pressione ESC para voltar"
            >
              ← Voltar
            </button>
            {breadcrumbTitle && (
              <div className="breadcrumb">
                {breadcrumbTitle}
              </div>
            )}
          </div>
        )}
        
        {/* Conteúdo de detalhe */}
        <div className="detail-content">
          {DetailComponent}
        </div>
      </div>
    </div>
  );
};

export default FullWidthViewer;
