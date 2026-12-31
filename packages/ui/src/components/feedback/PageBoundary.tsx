import { Component, type ReactNode } from "react";
import { Alert } from "./Alert";
import { Button } from "../actions/Button";

/** Une donnée illisible n’efface que la page : le menu reste utilisable et la lecture peut être retentée. */
export class PageBoundary extends Component<{ page: string; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidUpdate({ page }: { page: string }) {
    if (this.state.failed && page !== this.props.page) this.setState({ failed: false });
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return <div className="ui-stack"><Alert tone="danger">Cette page n’a pas pu être affichée.</Alert>
      <div><Button variant="outline" onClick={() => this.setState({ failed: false })}>Réessayer</Button></div></div>;
  }
}
