import { Component, lazy, Suspense, type ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import { m } from "@/paraglide/messages.js";

const loadViewer = () => import("./viewer");
const Viewer = lazy(loadViewer);

type Props = {
  src: string;
  rear: boolean;
  fallback: ReactNode;
};

// Keep the photo controls usable if WebGL, the viewer chunk or the GLB fails.
export class ImmersiveModel extends Component<Props> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    // useLoader caches failures too. Reopening the viewer should retry the download.
    void loadViewer().then(
      ({ clearViewerCache }) => clearViewerCache(this.props.src),
      () => undefined,
    );
  }

  render() {
    const { src, rear, fallback } = this.props;
    if (this.state.failed) {
      return (
        <>
          {fallback}
          <div role="status" className="model-status">
            {m.model_unavailable()}
          </div>
        </>
      );
    }
    return (
      <Suspense
        fallback={
          <div role="status" className="model-status">
            <LoaderCircle aria-hidden className="size-4 animate-spin" />
            {m.model_loading()}
          </div>
        }
      >
        <Viewer src={src} rear={rear} onLost={() => this.setState({ failed: true })} />
      </Suspense>
    );
  }
}
