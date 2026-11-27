import { Composition, Sequence } from "remotion";
import { Scene0_Intro } from "./scenes/Scene0_Intro";
import { Scene1_Hook } from "./scenes/Scene1_Hook";
import { Scene2_Introduction } from "./scenes/Scene2_Introduction";
import { Scene3_VisualIntuition } from "./scenes/Scene3_VisualIntuition";
import { Scene4_WorkedExample } from "./scenes/Scene4_WorkedExample";
import { Scene5_Interpretation } from "./scenes/Scene5_Interpretation";
import { Scene6_Summary } from "./scenes/Scene6_Summary";
import { VIDEO_CONFIG, TOTAL_FRAMES } from "./data/config";

export const RemotionRoot: React.FC = () => {
  const { scene0Frames, scene1Frames, scene2Frames, scene3Frames, scene4Frames, scene5Frames, scene6Frames } = VIDEO_CONFIG;

  return (
    <>
      {/* Full composition — all scenes sequenced */}
      <Composition
        id="SecantToTangent"
        component={FullVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />

      {/* Individual scene compositions for preview/testing */}
      <Composition
        id="Scene0-Intro"
        component={Scene0_Intro}
        durationInFrames={scene0Frames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="Scene1-Hook"
        component={Scene1_Hook}
        durationInFrames={scene1Frames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="Scene2-Introduction"
        component={Scene2_Introduction}
        durationInFrames={scene2Frames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="Scene3-VisualIntuition"
        component={Scene3_VisualIntuition}
        durationInFrames={scene3Frames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="Scene4-WorkedExample"
        component={Scene4_WorkedExample}
        durationInFrames={scene4Frames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="Scene5-Interpretation"
        component={Scene5_Interpretation}
        durationInFrames={scene5Frames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="Scene6-Summary"
        component={Scene6_Summary}
        durationInFrames={scene6Frames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};

/**
 * Full video — Intro + all 6 scenes in sequence.
 */
const FullVideo: React.FC = () => {
  const { scene0Frames, scene1Frames, scene2Frames, scene3Frames, scene4Frames, scene5Frames, scene6Frames } = VIDEO_CONFIG;
  let offset = 0;

  return (
    <>
      <Sequence from={offset} durationInFrames={scene0Frames} name="Scene 0 — Intro">
        <Scene0_Intro />
      </Sequence>

      <Sequence from={(offset += scene0Frames)} durationInFrames={scene1Frames} name="Scene 1 — Hook">
        <Scene1_Hook />
      </Sequence>

      <Sequence from={(offset += scene1Frames)} durationInFrames={scene2Frames} name="Scene 2 — Introduction">
        <Scene2_Introduction />
      </Sequence>

      <Sequence from={(offset += scene2Frames)} durationInFrames={scene3Frames} name="Scene 3 — Visual Intuition">
        <Scene3_VisualIntuition />
      </Sequence>

      <Sequence from={(offset += scene3Frames)} durationInFrames={scene4Frames} name="Scene 4 — Worked Example">
        <Scene4_WorkedExample />
      </Sequence>

      <Sequence from={(offset += scene4Frames)} durationInFrames={scene5Frames} name="Scene 5 — Interpretation">
        <Scene5_Interpretation />
      </Sequence>

      <Sequence from={(offset += scene5Frames)} durationInFrames={scene6Frames} name="Scene 6 — Summary">
        <Scene6_Summary />
      </Sequence>
    </>
  );
};
