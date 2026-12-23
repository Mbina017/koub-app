import {Composition} from 'remotion';
import {HowToOrder, REAL_LENGTH} from './compositions/HowToOrder';
import {MenuOrder, MENU_ORDER} from './compositions/MenuOrder';
import {Opening, openingFrames} from './compositions/Opening';
import {CupStory, cupStoryFrames} from './compositions/CupStory';
import {FPS, SIZES} from './brand/tokens';

// Every KOUB video is listed here. Add new ones under src/compositions/<Name>/.
export const RemotionRoot = () => (
  <>
    <Composition
      id="HowToOrder"
      component={HowToOrder}
      durationInFrames={Math.round(REAL_LENGTH * FPS)}
      fps={FPS}
      width={SIZES.reel.width}
      height={SIZES.reel.height}
    />
    <Composition
      id="MenuOrder"
      component={MenuOrder}
      durationInFrames={Math.round(MENU_ORDER.total * FPS)}
      fps={FPS}
      width={SIZES.reel.width}
      height={SIZES.reel.height}
    />
    <Composition id="Opening" component={Opening} durationInFrames={openingFrames()} fps={FPS}
      width={SIZES.reel.width} height={SIZES.reel.height} />
    <Composition id="CupStory" component={CupStory} durationInFrames={cupStoryFrames()} fps={FPS}
      width={SIZES.reel.width} height={SIZES.reel.height} />
  </>
);
