// The app renders "Ep" + the video's number, like Ep001. Add new videos in index.ts, not here.
import { Composition, registerRoot } from "remotion";
import { FPS, H, W } from "../kit/theme";
import { WorldPicture } from "../kit/WorldPicture";
import * as world from "../world/world";
import { VIDEOS } from "./index";

const World: React.FC<{ place: string }> = ({ place }) => <WorldPicture world={world} place={place} />;

export const Root: React.FC = () => (
  <>
    {VIDEOS.map((v) => (
      <Composition key={v.id} id={v.id} component={v.component} durationInFrames={v.frames} fps={FPS} width={W} height={H} />
    ))}
    <Composition id="World" component={World} durationInFrames={1} fps={FPS} width={W} height={H} defaultProps={{ place: "" }} />
  </>
);

registerRoot(Root);
