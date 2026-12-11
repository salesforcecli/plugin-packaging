/*
 * Copyright 2026, Salesforce, Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { Messages } from '@salesforce/core';
import { PackagingSObjects } from '@salesforce/packaging';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const installMsgs = Messages.loadMessages('@salesforce/plugin-packaging', 'package_install');

export function parseInstallStatus(
  binName: string,
  request: PackagingSObjects.PackageInstallRequest,
  username: string,
  alias?: string
): string {
  const pkgIdOrAlias = alias ?? request.SubscriberPackageVersionKey;
  const { Status } = request;
  if (Status === 'SUCCESS') {
    return installMsgs.getMessage('package-install-success', [pkgIdOrAlias]);
  } else if (['IN_PROGRESS', 'UNKNOWN'].includes(Status)) {
    return installMsgs.getMessage('packageInstallInProgress', [binName, request.Id, username]);
  } else {
    let errorMessage = '<empty>';
    const errors = request?.Errors?.errors;
    if (errors?.length) {
      errorMessage = 'Installation errors: ';
      for (let i = 0; i < errors.length; i++) {
        errorMessage += `\n${i + 1}) ${errors[i].message}`;
      }
    }
    throw installMsgs.createError('packageInstallError', [errorMessage]);
  }
}
