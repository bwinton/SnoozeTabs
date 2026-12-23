#! /usr/bin/env node

const path = require('path');
const fs = require('fs');
const packageMeta = require('../package.json');

const manifest = Object.assign({
  'author': packageMeta.author,
  'version': packageMeta.version,
  'homepage_url': packageMeta.homepage,
  'browser_specific_settings': {
    'gecko': {
      'id': packageMeta.id,
      'strict_min_version': '140.0',
      // AMO requires new add-ons to declare this. Nothing leaves the browser.
      'data_collection_permissions': {
        'required': ['none']
      }
    }
  }
}, packageMeta.webextensionManifest);

const outPath = path.join(path.dirname(__dirname), 'dist', 'manifest.json');
fs.writeFileSync(outPath, JSON.stringify(manifest, null, '  '));
