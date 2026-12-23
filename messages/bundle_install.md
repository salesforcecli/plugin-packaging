# summary

Install a specific version of a package bundle in the target org.

# description

During developer preview, package bundles can be installed only in scratch orgs. To install a package bundle in a scratch org, add the PackageBundles feature to the scratch org definition file.

# examples

- Install a package bundle version in a scratch org and wait 10 minutes for the installation to complete:

  <%= config.bin %> <%= command.id %> --external-id 1b4e28ba-2fa1-11d2-883f-0016d3cca427 --target-org my-scratch-org --wait 10

# flags.external-id.summary

External ID of the package bundle version to install.

# flags.external-id.description

The external ID is a UUID, such as "1b4e28ba-2fa1-11d2-883f-0016d3cca427".

# flags.target-org.summary

Username or alias of the org in which to install the package bundle version. Not required if the `target-org` configuration variable is already set.

# flags.wait.summary

Number of minutes to wait for the installation to complete.

# flags.verbose.summary

Display extended details about the installation.

# requestInProgress

Installing package bundle.

# bundleInstallWaitingStatus

%d minutes remaining until timeout. Install status: %s

# bundleInstallFinalStatus

Install status: %s

# bundleInstallSuccess

Successfully installed bundle [%s]

# bundleInstallError

Encountered errors installing the bundle! %s

# bundleInstallInProgress

Bundle installation is currently %s. You can continue to query the status using
sf package bundle install report -i %s -o %s
