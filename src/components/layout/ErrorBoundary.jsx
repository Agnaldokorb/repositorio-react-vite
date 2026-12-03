import { Component } from "react";

/**
 * Captura erros de renderização dos filhos (inclusive falha ao carregar um
 * componente lazy) e mostra o `fallback` no lugar.
 * Quando `resetKey` muda (ex.: a rota), o erro é limpo e os filhos voltam.
 */
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    this.props.onError?.(error, info);
  }

  componentDidUpdate(prevProps) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return this.props.fallback ?? null;
    }

    return this.props.children;
  }
}
