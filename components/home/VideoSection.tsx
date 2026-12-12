import { Fa } from './parts';
import Icon from '@/components/ui/Icon';
import { video } from '@/lib/home-content';
import { pictureSize } from '@/lib/picture-size';

/** Wide photo with a play button; HomeScripts opens the video in the window below. */
export default function VideoSection() {
  return (
    <div className="video-section fix" id="video">
      <div className="video-wrapper fix">
        <img data-speed=".8" src={`/images/home/${video.image}.webp`} {...pictureSize(`/images/home/${video.image}.webp`)} alt="" />
        <div className="video">
          <a href={`https://www.youtube.com/watch?v=${video.id}`} className="video-popup ripple video-btn" data-video={video.id} target="_blank" rel="noopener" aria-label="Play video">
            <Fa className="fas fa-play" name="play" />
          </a>
        </div>
      </div>
      <dialog className="video-dialog" aria-label="Company video">
        <button type="button" aria-label="Close video">
          <Icon name="x" />
        </button>
        <div />
      </dialog>
    </div>
  );
}
