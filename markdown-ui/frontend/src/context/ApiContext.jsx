import React, { createContext, useState, useCallback } from 'react';
import axios from 'axios';

const ApiContext = createContext();

export const ApiProvider = ({ children }) => {
  const [structure, setStructure] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchResults, setSearchResults] = useState(null);
  const [searchTaskResults, setSearchTaskResults] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [taskStats, setTaskStats] = useState(null);
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [errorTasks, setErrorTasks] = useState(null);
  const [changes, setChanges] = useState([]);
  const [changeDetail, setChangeDetail] = useState(null);
  const [loadingChanges, setLoadingChanges] = useState(false);
  const [errorChanges, setErrorChanges] = useState(null);

  const fetchStructure = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('/api/structure');
      setStructure(response.data);
    } catch (err) {
      setError('Erro ao carregar estrutura: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchFile = useCallback(async (filePath) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/files/${filePath}`);
      setSelectedFile(response.data);
      return response.data;
    } catch (err) {
      setError('Erro ao carregar arquivo: ' + err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const search = useCallback(async (query) => {
    if (!query || query.length < 2) {
      setSearchResults(null);
      setSearchTaskResults(null);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('/api/search', { params: { q: query } });
      setSearchResults(response.data.results);
      setSearchTaskResults(response.data.tasks || []);
    } catch (err) {
      setError('Erro ao buscar: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchTasks = useCallback(async (status = 'all') => {
    setLoadingTasks(true);
    setErrorTasks(null);
    try {
      const params = status !== 'all' ? { status } : {};
      const response = await axios.get('/api/tasks', { params });
      setTasks(response.data.tasks);
      setTaskStats(response.data.stats);
    } catch (err) {
      setErrorTasks('Erro ao carregar tarefas: ' + err.message);
    } finally {
      setLoadingTasks(false);
    }
  }, []);

  const fetchChanges = useCallback(async (force = false) => {
    setLoadingChanges(true);
    setErrorChanges(null);
    try {
      const params = force ? { force: true } : {};
      const response = await axios.get('/api/changes', { params });
      setChanges(response.data.changes || []);
    } catch (err) {
      setErrorChanges('Erro ao carregar changes: ' + err.message);
    } finally {
      setLoadingChanges(false);
    }
  }, []);

  const fetchChangeDetail = useCallback(async (changeId) => {
    setLoadingChanges(true);
    setErrorChanges(null);
    try {
      const response = await axios.get(`/api/changes/${changeId}`);
      setChangeDetail(response.data);
      return response.data;
    } catch (err) {
      setErrorChanges('Erro ao carregar detalhe da change: ' + err.message);
      return null;
    } finally {
      setLoadingChanges(false);
    }
  }, []);

  const value = {
    structure,
    loading,
    error,
    selectedFile,
    searchResults,
    searchTaskResults,
    tasks,
    taskStats,
    loadingTasks,
    errorTasks,
    changes,
    changeDetail,
    loadingChanges,
    errorChanges,
    fetchStructure,
    fetchFile,
    search,
    fetchTasks,
    fetchChanges,
    fetchChangeDetail,
    clearError: () => setError(null),
    clearErrorTasks: () => setErrorTasks(null),
    clearSearch: () => { setSearchResults(null); setSearchTaskResults(null); }
  };

  return <ApiContext.Provider value={value}>{children}</ApiContext.Provider>;
};

export const useApi = () => {
  const context = React.useContext(ApiContext);
  if (!context) {
    throw new Error('useApi deve ser usado dentro de ApiProvider');
  }
  return context;
};
