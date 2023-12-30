import {
  ICreateAccountUseCase,
  CreateAccountUseCase,
  IAccountMapper,
  IAccountRepo,
  IAccountRoleTypeMapper,
  IAccountRoleTypeRepo,
  IGetAccountRoleTypesUseCase,
  GetAccountRoleTypesUseCase,
  IAccountRoleActionMapper,
  IAccountRoleActionRepo,
  IGetAccountRoleActionUseCase,
  GetAccountRoleActionUseCase,
  IGetAccountUseCase,
  GetAccountUseCase,
  IUpdateAccountSettingUseCase,
  UpdateAccountSettingsUseCase,
  IRequestAccountDeletionUseCase,
  RequestAccountDeletionUseCase,
  ICancelAccountDeleteRequestUseCase,
  CancelAccountDeleteRequestUseCase,
  IAnonymizeAccountUseCase,
  AnonymizeAccountUseCase,
} from '@account';
import {
  MongoAccountMapper,
  MongoAccountRepo,
  MongoAccountRoleTypeMapper,
  MongoAccountRoleTypeRepo,
  MongoAccountRoleActionMapper,
  MongoAccountRoleActionRepo,
} from '@infra';
import { ContainerModule, interfaces } from 'inversify';
import { accountTokens } from '../tokens';

export const accountModule = new ContainerModule((bind: interfaces.Bind) => {
  bind<ICreateAccountUseCase>(accountTokens.createAccountUseCase).to(
    CreateAccountUseCase
  );

  bind<IAccountMapper>(accountTokens.mongoAccountMapper).to(MongoAccountMapper);

  bind<IAccountRepo>(accountTokens.mongoAccountRepo).to(MongoAccountRepo);

  bind<IAccountRoleTypeMapper>(accountTokens.mongoAccountRoleTypeMapper).to(
    MongoAccountRoleTypeMapper
  );

  bind<IAccountRoleTypeRepo>(accountTokens.mongoAccountRoleTypeRepo).to(
    MongoAccountRoleTypeRepo
  );

  bind<IGetAccountRoleTypesUseCase>(accountTokens.getAccountRoleTypeUseCase).to(
    GetAccountRoleTypesUseCase
  );

  bind<IAccountRoleActionMapper>(accountTokens.mongoAccountRoleActionMapper).to(
    MongoAccountRoleActionMapper
  );

  bind<IAccountRoleActionRepo>(accountTokens.mongoAccountRoleActionRepo).to(
    MongoAccountRoleActionRepo
  );

  bind<IGetAccountRoleActionUseCase>(
    accountTokens.getAccountRoleActionUseCase
  ).to(GetAccountRoleActionUseCase);

  bind<IGetAccountUseCase>(accountTokens.getAccountUseCase).to(
    GetAccountUseCase
  );

  bind<IUpdateAccountSettingUseCase>(
    accountTokens.updateAccountSettingUseCase
  ).to(UpdateAccountSettingsUseCase);

  bind<IRequestAccountDeletionUseCase>(
    accountTokens.requestAccountDeletionUseCase
  ).to(RequestAccountDeletionUseCase);

  bind<ICancelAccountDeleteRequestUseCase>(
    accountTokens.cancelAccountDeleteRequestUseCase
  ).to(CancelAccountDeleteRequestUseCase);

  bind<IAnonymizeAccountUseCase>(accountTokens.anonymizeAccountUseCase).to(
    AnonymizeAccountUseCase
  );
});
