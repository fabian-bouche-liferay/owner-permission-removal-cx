/**
 * SPDX-FileCopyrightText: (c) 2000 Liferay, Inc. https://liferay.com
 * SPDX-License-Identifier: LGPL-2.1-or-later OR LicenseRef-Liferay-DXP-EULA-2.0.0-2023-06
 */

import express from 'express';

import config from './util/configTreePath.js';

import {
	corsWithReady,
	liferayJWT,
} from './util/liferay-oauth2-resource-server.js';

import {logger} from './util/logger.js';

const serverPort = config['server.port'];
const app = express();

logger.log(`config: ${JSON.stringify(config, null, '\t')}`);

app.use(express.json());
app.use(corsWithReady);
app.use(liferayJWT);

app.get(config.readyPath, (req, res) => {
	res.send('READY');
});

app.post('/workflow/action/remove-owner-permissions', async (req, res) => {

	const [, bearerToken] = req.headers.authorization.split('Bearer ');

	const body = req.body;

	const groupId = body.groupId;
	const entryClassName = body.entryClassName;
	const entryId = body.entryDTO.id;

	res.status(200).send();

	if(entryClassName == "com.liferay.journal.model.JournalArticle") {
		fetch(`${config['com.liferay.lxc.dxp.server.protocol']}://${config['com.liferay.lxc.dxp.mainDomain']}/o/headless-delivery/v1.0/structured-contents/${entryId}/permissions`, {
			headers: {
				'Authorization': `Bearer ${bearerToken}`
			}
		}).then(response => {
			return response.json();
		}).then(json => {
			const items = json.items;
			const ownerRemovedActionsItems = items.map(item => {
				if (item.roleName === 'Owner') {
					return { ...item, actionIds: [] };
				}
				return { ...item };
			});
			fetch(`${config['com.liferay.lxc.dxp.server.protocol']}://${config['com.liferay.lxc.dxp.mainDomain']}/o/headless-delivery/v1.0/structured-contents/${entryId}/permissions`, {
				method: 'PUT',
				headers: {
					'Authorization': `Bearer ${bearerToken}`,
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(ownerRemovedActionsItems)
			})			
		});
	}

});

app.listen(serverPort, () => {
	logger.log(`App listening on ${serverPort}`);
});

export default app;