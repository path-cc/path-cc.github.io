import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AnnouncementBar from './AnnouncementBar';

/** The home page's announcement, shown above the site header. */
export default function HomeAnnouncement() {
  return (
    <AnnouncementBar icon={<AutoAwesomeIcon fontSize='small' />} href='/ai-hubs/' linkLabel='AI Hub support'>
      <b>NSF AI Infrastructure Hub</b> teams, the PATh team is ready to help
    </AnnouncementBar>
  );
}
