import { Channel as TChannel } from "../api/channel/Channel";

export const CHANNEL_TITLE_FIELD = "title";

export const ChannelTitle = (record: TChannel): string => {
  return record.title?.toString() || String(record.id);
};
