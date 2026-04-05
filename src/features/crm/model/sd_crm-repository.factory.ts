import type { sd_CrmRepository } from '@/entities/sd_crm-repository';
import { SdMockCrmRepository } from '@/features/crm/model/sd_mock-crm.repository';
import { SdPocketbaseCrmRepository } from '@/features/crm/model/sd_pocketbase-crm.repository';
import { sd_env } from '@/shared/config/sd_env';

let sd_repositorySingleton: sd_CrmRepository | null = null;

export function sd_getCrmRepository(): sd_CrmRepository {
  if (sd_repositorySingleton) {
    return sd_repositorySingleton;
  }

  if (sd_env.sd_dataSource === 'pocketbase') {
    sd_repositorySingleton = new SdPocketbaseCrmRepository();
    return sd_repositorySingleton;
  }

  sd_repositorySingleton = new SdMockCrmRepository();
  return sd_repositorySingleton;
}

