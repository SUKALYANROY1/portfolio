"use client";

import dynamic from "next/dynamic";
import { Component } from "react";

// WebGL scenes load only in the browser. If a scene throws (no WebGL, a
// failed model), the boundary hides it and the page keeps working.
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

function safe(load) {
  const Scene = dynamic(load, { ssr: false });
  return function SafeScene(props) {
    return <SceneBoundary><Scene {...props} /></SceneBoundary>;
  };
}

export const ComputersCanvas = safe(() => import("./computers"));
export const EarthCanvas = safe(() => import("./earth"));
export const StarsCanvas = safe(() => import("./stars"));
export const BallsCanvas = safe(() => import("./balls"));
