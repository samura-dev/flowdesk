import PocketBase from 'pocketbase';
import { sd_env } from '@/shared/config/sd_env';

export const sd_pb = new PocketBase(sd_env.sd_pocketbaseUrl);
sd_pb.autoCancellation(false);
