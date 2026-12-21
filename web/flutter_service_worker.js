'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "c6984d802c9a74794d8c4ac625ab9389",
"assets/AssetManifest.bin.json": "905b1a07950996676d740cd270fba859",
"assets/AssetManifest.json": "6a2356cb54d74afce2cacdb421b56c8a",
"assets/assets/buildno.txt": "10dfbdd4cec564ac0cf525cb1e6d9db5",
"assets/assets/data/tempdata.json": "30a8df72ffdb125b76c662774c235a3b",
"assets/assets/images/101-a.png": "cb57c67fc67bce8e6089296c763b141d",
"assets/assets/images/101-b.png": "75476982c2cba82d7a0d55a411f5956d",
"assets/assets/images/102-a.png": "b1a190849363a5d9ef89649c2f4a652c",
"assets/assets/images/102-b.png": "065dc9f2e8f6378987026de8a6bcd3ab",
"assets/assets/images/102-c.png": "380466f9d22da88548082c7a0399c581",
"assets/assets/images/103-a.png": "ab1c76dcaffb3e8c02f47b8278364681",
"assets/assets/images/103-b.png": "07cadc2d1077bbddacf1a3dea08c0852",
"assets/assets/images/104-a.png": "67d662a17eb1f9024f35a9569651fc8c",
"assets/assets/images/104-b.png": "1ec2433f3f1dc36cef74b93b2f25de8f",
"assets/assets/images/105-a.png": "ef012e2f6adaefa5f3bbf7ef01fa7af2",
"assets/assets/images/105-b.png": "6f8076f3378edf00143e6ea38c5fec59",
"assets/assets/images/106-a.png": "64d5483445109e522df72f01f1163c8f",
"assets/assets/images/106-b.png": "6e6bc2d4b112ca836aaa041127fdcd7d",
"assets/assets/images/accounts_color.svg": "94b742e666413a65e7aac8bffe31b8cc",
"assets/assets/images/accounts_icon.svg": "7beec5d40971c5025719106cac04cfdd",
"assets/assets/images/arrow_backward.svg": "a4d832cb97e9102f8df857993ce027f8",
"assets/assets/images/arrow_forward.svg": "5c773e8b3cb18789407f2f05e7b07960",
"assets/assets/images/bg_logo.png": "4075f71540812c87e12b1a1a1b36f528",
"assets/assets/images/branch.png": "9f843fb5e041c9331168cd1e99318369",
"assets/assets/images/cases_icon.svg": "b01b3148f7c7f3222ac5dc2664ced153",
"assets/assets/images/change_password.svg": "d8f367f6e9da9ace99d44bb1ca48e095",
"assets/assets/images/company.png": "72a949ab02d071549107c7fc92230b71",
"assets/assets/images/contact.svg": "94b742e666413a65e7aac8bffe31b8cc",
"assets/assets/images/contacts_icon.svg": "8beb7a8bbc8686c7dac41352c4ad41cd",
"assets/assets/images/dashboard_icon.svg": "939f8cb0df4b85ea09bf07df67eabb44",
"assets/assets/images/docs.png": "197431b6861c67494d9f4ce042f8807c",
"assets/assets/images/doctras.png": "89a3a300e7c531b5bb4cffb0da5e6280",
"assets/assets/images/documents_icon.svg": "597ee0c76cd5ef68dd1943f68fe3e4de",
"assets/assets/images/events_icon.svg": "db806599aa8b231140677224f7e32395",
"assets/assets/images/filter.svg": "9dd00eceb9c8666cc79a1745493b92a6",
"assets/assets/images/flag.svg": "fe0dd3069ac1372725d09f91e901f4bb",
"assets/assets/images/icon_close.svg": "09e98d87de2d4ef64f7a7cacd02342cb",
"assets/assets/images/icon_delete_color.svg": "8dfc58f4024b64a420e841a43fce440a",
"assets/assets/images/Icon_edit_color.svg": "9a61b1c7f636df3db60da2015d7b0990",
"assets/assets/images/identification.svg": "51b33193be74b1e299b2d9b030942a9a",
"assets/assets/images/invoices_icon.svg": "15de775e4bee37f11a0f12c7e04e87d9",
"assets/assets/images/item.png": "a017a377c25a2c13d8a34f2e3da89457",
"assets/assets/images/leads_icon.svg": "931e86c007434cb2f5a12f97be015c1a",
"assets/assets/images/logo-512.png": "cf35e9d11178545981a9f2f1015152d3",
"assets/assets/images/logo.png": "8714d1fff7d5111845b9bcc3e3d9e77c",
"assets/assets/images/logout_icon.svg": "b378376af25f588b497ef4ec50f8ac11",
"assets/assets/images/logox.jpg": "c8333b4efd59a2119322f29b84e7bf3c",
"assets/assets/images/logo_google.svg": "ece912265da6291aaf4d75db3dc0f4b5",
"assets/assets/images/menu.svg": "0019d04e8d7ff0f00ac8bb397fa2fb10",
"assets/assets/images/new/add-1.svg": "6083fcbf896c133c6c813cb1cb12b523",
"assets/assets/images/new/add-2.svg": "d28869ef4c530535c8d4e5b7a0924a8e",
"assets/assets/images/new/add-3.svg": "0c3bcc46e395c5eea44a1773c31aac93",
"assets/assets/images/new/add.svg": "77582b385e32241224f25b1556dc2f25",
"assets/assets/images/new/agenda.svg": "1b6a6a405b20e7cfaffc532f66b54bf4",
"assets/assets/images/new/alarm-1.svg": "1e92971bb9078362464f10a00357f8a5",
"assets/assets/images/new/alarm-clock-1.svg": "13ada1959563d9368f0a67f7c124a0cf",
"assets/assets/images/new/alarm-clock.svg": "2a4c466b0d28ec16616915c119a1ea82",
"assets/assets/images/new/alarm.svg": "1f7bbd833bdda4b2e758d41bc8c0ad02",
"assets/assets/images/new/albums.svg": "d4c5669b9c4454c5af313f2b73df032f",
"assets/assets/images/new/app.svg": "f039aa64687cd9311c041b36e888956a",
"assets/assets/images/new/archive-1.svg": "dd67cf9d6af795070dc05ce2cfc7cad1",
"assets/assets/images/new/archive-2.svg": "79cf05665f985a372c514d49a4e0f843",
"assets/assets/images/new/archive-3.svg": "28fe0ef32105c501970afa353fbf6817",
"assets/assets/images/new/archive.svg": "ab089c53d56fb60266b36ddea964962f",
"assets/assets/images/new/attachment.svg": "58086e05c5b67a7a845908759ac3bdaf",
"assets/assets/images/new/back.svg": "d9e57fdf4eea3ef11790a7f9bb2dedfb",
"assets/assets/images/new/battery-1.svg": "6283d1dde0ca5857d145cab115fcd26a",
"assets/assets/images/new/battery-2.svg": "97d9f8eaed8110a1abae01d73228c48e",
"assets/assets/images/new/battery-3.svg": "d054c0bac9bc4721c268f51a8c3ec225",
"assets/assets/images/new/battery-4.svg": "5762c4efa48d089e9981e6e5bc9c1878",
"assets/assets/images/new/battery-5.svg": "959dbace7ee67e3078063bb93fe34a7b",
"assets/assets/images/new/battery-6.svg": "362763a6cf5a01349e7d0562aa5e190a",
"assets/assets/images/new/battery-7.svg": "85cd946249bd6061a6fda7f0ab6bfafc",
"assets/assets/images/new/battery-8.svg": "4a621e22421d42b431330d7df81599d2",
"assets/assets/images/new/battery-9.svg": "4193a531b3cb7ef392c29a125125bf48",
"assets/assets/images/new/battery.svg": "97598e4d6cc7c50e87180bfbee62cf0c",
"assets/assets/images/new/binoculars.svg": "a9e3c25550894521c15da964bb7b5753",
"assets/assets/images/new/blueprint.svg": "fcd99113d735d37f1e95e2f4ddb449a3",
"assets/assets/images/new/bluetooth-1.svg": "422796a6329419ecd4912c1b56193aed",
"assets/assets/images/new/bluetooth.svg": "f0f3c048d75c0cba0596f57c385fd7c6",
"assets/assets/images/new/bookmark-1.svg": "23e3db6de04b328343bdd4ad2d395c43",
"assets/assets/images/new/bookmark.svg": "a97c839c5bb61ffe7302d4d14893a15e",
"assets/assets/images/new/briefcase.svg": "4d5798ed1d12efed6a83040fc42f9bba",
"assets/assets/images/new/broken-link.svg": "dafb506b408da0bd9e760dfaf4b7d5e3",
"assets/assets/images/new/calculator-1.svg": "6ac55fd4b5e990e66a8abe3f7fc1ec2e",
"assets/assets/images/new/calculator.svg": "292f164bf8a4ae23ac51b0ceb632cb64",
"assets/assets/images/new/calendar-1.svg": "a1b51ed24919cc2f4505c55ec1052028",
"assets/assets/images/new/calendar-2.svg": "8989d65b17712eb53b53bb1be3ee3f5b",
"assets/assets/images/new/calendar-3.svg": "556e1eac87b648e10248150aae92e7da",
"assets/assets/images/new/calendar-4.svg": "61b1a174669aaba750112400ff82621b",
"assets/assets/images/new/calendar-5.svg": "e82517b2df0f8bab1043b0d9608a156d",
"assets/assets/images/new/calendar-6.svg": "a4b07a411939e79bb4708dde369561c6",
"assets/assets/images/new/calendar-7.svg": "7bf199918881b27a6e9cdb41e828aabc",
"assets/assets/images/new/calendar.svg": "bdc8a08c018af24c86059cfd36de232a",
"assets/assets/images/new/checked-1.svg": "bbcef8753e4e7ba8099c906251f57b90",
"assets/assets/images/new/checked.svg": "ca9fb9ca8f85b4cc2ad672b854618cad",
"assets/assets/images/new/clock-1.svg": "498685a292428c9a11f7466c77bd5243",
"assets/assets/images/new/clock.svg": "7177296d39fd358f9fbd93f17e48064f",
"assets/assets/images/new/close.svg": "581bcdbbdf162d4c62a17a7e875312be",
"assets/assets/images/new/cloud-computing-1.svg": "05eb1baf05c3f6e25cb09a0a11917063",
"assets/assets/images/new/cloud-computing-2.svg": "51638bd0491916ba1f8d4b35933d3ca6",
"assets/assets/images/new/cloud-computing-3.svg": "c43e1c8ed4f5b7282f5390d975d3c4bb",
"assets/assets/images/new/cloud-computing-4.svg": "db9f14dd53d2513685ff94fc526f4aec",
"assets/assets/images/new/cloud-computing-5.svg": "0d1925017e02d7ad25ccd58bfc1a68ef",
"assets/assets/images/new/cloud-computing.svg": "4f2db87e70849e4cfb0bbcc7e1d0b931",
"assets/assets/images/new/cloud.svg": "e8470e960a68a9d504dd4775731b3895",
"assets/assets/images/new/command.svg": "4c3ee563619f3ed0517ba3e452923989",
"assets/assets/images/new/compact-disc-1.svg": "b397d8080d83196fd82438f73da37063",
"assets/assets/images/new/compact-disc-2.svg": "814190ca1291521cfae4b821bc77c4d4",
"assets/assets/images/new/compact-disc.svg": "e0b2372304b2e86449890c2242de6bbc",
"assets/assets/images/new/compass.svg": "959f67502284c1b9bc65ef2e4cb4881b",
"assets/assets/images/new/compose.svg": "91f5fcb8e0f3fe0e5acbecb95f721f3b",
"assets/assets/images/new/controls-1.svg": "4517193b2642ad10e8455a969e049ca4",
"assets/assets/images/new/controls-2.svg": "7caff67c7adee30a67e06a8bbb4444d4",
"assets/assets/images/new/controls-3.svg": "db1cefcb085cb5f92d31aa76a8fa9c5b",
"assets/assets/images/new/controls-4.svg": "3d975fa561612ca70706af801212fb93",
"assets/assets/images/new/controls-5.svg": "3145bdda5d4fe897d2f5621e774c45f3",
"assets/assets/images/new/controls-6.svg": "9e503cec8e7287e76a1a977cbde6ab6d",
"assets/assets/images/new/controls-7.svg": "a8ec4ec83bf0119993564d33cb3ff9a0",
"assets/assets/images/new/controls-8.svg": "d5629e6b23b0c2ac880b7f944c326643",
"assets/assets/images/new/controls-9.svg": "703d0028b0a925bdcae0c6369569cd03",
"assets/assets/images/new/controls.svg": "09804f19d4239ed3b98e193a26ba361e",
"assets/assets/images/new/database-1.svg": "6444338006ac3f2aedb5ffa60dae0a7d",
"assets/assets/images/new/database-2.svg": "10c7c60aff3bb2a666d026bff3dc6ef3",
"assets/assets/images/new/database-3.svg": "d3f657bbc54fa50fce11f847c2b577d2",
"assets/assets/images/new/database.svg": "86016af75ac677b21c2a1d2a4fad509e",
"assets/assets/images/new/diamond.svg": "6c4f778f36b0788cc1e65af9c21cf908",
"assets/assets/images/new/diploma.svg": "1cd07734490b57699faf472d18e4d0b6",
"assets/assets/images/new/dislike-1.svg": "33c3d0de49ec13c706669acf4389d653",
"assets/assets/images/new/dislike.svg": "5f88c7ff0fc30274d8d61ff4851cc07a",
"assets/assets/images/new/divide-1.svg": "2c10e807f567e9800f308c7ab841787b",
"assets/assets/images/new/divide.svg": "d02a4cd9abbc211a627f5dbf55711b22",
"assets/assets/images/new/division.svg": "c22a47d4d8db747a5304155fd79eeec4",
"assets/assets/images/new/document.svg": "4741f482e7534bc5cd91b2f4cc7ec9bc",
"assets/assets/images/new/download.svg": "837f515c3bc48378fb29f6bb2292b9b8",
"assets/assets/images/new/edit-1.svg": "d4c674fcbaa074fcb67ab2f3afb2ba26",
"assets/assets/images/new/edit.svg": "60a471253b51c49c21fd27ed158c6c08",
"assets/assets/images/new/eject-1.svg": "f4e4d966dba9654ddd06ecee92681206",
"assets/assets/images/new/eject.svg": "17505432ff4f71a4192b922723b65160",
"assets/assets/images/new/equal-1.svg": "5f11b85368a7785f5cf105f6b1a94fab",
"assets/assets/images/new/equal-2.svg": "381899f2c235c00dd7fd5051d78ccef4",
"assets/assets/images/new/equal.svg": "3c0ac7add67c0ae4241f39cfd7d7dd96",
"assets/assets/images/new/error.svg": "35a6ccb5ed555dd6c31878ae02c9fd0d",
"assets/assets/images/new/exit-1.svg": "7c6aeccd7aeb1dcef605fa65fb49f1e7",
"assets/assets/images/new/exit-2.svg": "0a8857c9103ab3584f0445c71f6ebdbc",
"assets/assets/images/new/exit.svg": "43013171377aaa5a421e451bfeaf941e",
"assets/assets/images/new/eyeglasses.svg": "529c2bf5cde15928866f430e83b22406",
"assets/assets/images/new/fast-forward-1.svg": "491fe89f9a13122950a382439d37817a",
"assets/assets/images/new/fast-forward.svg": "8d0e98ffb917f165998de7dc662b21e3",
"assets/assets/images/new/fax.svg": "1367e7d4671199b7505b0418bf470fef",
"assets/assets/images/new/file-1.svg": "651db13f1b94ea9b6894e236dee1af11",
"assets/assets/images/new/file-2.svg": "e15ca8561b5eca529cd46238340a7068",
"assets/assets/images/new/file.svg": "57384017cd5f7ee5b175e9b4ed52c75f",
"assets/assets/images/new/film.svg": "6794d2f3d940124cefb7688d1e516141",
"assets/assets/images/new/fingerprint.svg": "b53737151f7253f891c4748fa56c80f3",
"assets/assets/images/new/flag-1.svg": "3be9bf91c8193a6b4a33487a2f4454fd",
"assets/assets/images/new/flag-2.svg": "524f308751047f8626f60e9edaadaf29",
"assets/assets/images/new/flag-3.svg": "b555b6060ff10623771c28108ad4ec9a",
"assets/assets/images/new/flag-4.svg": "addc02f4dcf0e2f6161de5608c6e8081",
"assets/assets/images/new/flag.svg": "8105825818f8be3968a971830b7ae5f3",
"assets/assets/images/new/focus.svg": "1f8afeb7cc2562a3a745f4961c10852b",
"assets/assets/images/new/folder-1.svg": "f9af9ddab06a2bfb6148b4ad991ced4f",
"assets/assets/images/new/folder-10.svg": "feffd839264797380225b2f944581d49",
"assets/assets/images/new/folder-11.svg": "cfca5246f35f51e390f4febc2125f63d",
"assets/assets/images/new/folder-12.svg": "f8af0c07cb221fda885f082171b15485",
"assets/assets/images/new/folder-13.svg": "f0b58b144cf6a67cc23c752d21c840ed",
"assets/assets/images/new/folder-14.svg": "b7bfa7896c024eaa0e5b64c99da8744e",
"assets/assets/images/new/folder-15.svg": "d552820a473c20b747b014c6d8d7373e",
"assets/assets/images/new/folder-16.svg": "b3973ff9536e108a34d0d77f4ad75c8f",
"assets/assets/images/new/folder-17.svg": "740618ac689574d49d7745cbcc547ff4",
"assets/assets/images/new/folder-18.svg": "20b42cb7dd1a4248f355bb9a065ce806",
"assets/assets/images/new/folder-19.svg": "16496caead4f0645ac55e0435837bf92",
"assets/assets/images/new/folder-2.svg": "5f8d5aa04ac924a84b3ab4ac56be361a",
"assets/assets/images/new/folder-3.svg": "e4fa164bb679d9244cb0548e5bb4a48d",
"assets/assets/images/new/folder-4.svg": "64114435435e2d3e3447f0ee1b46d263",
"assets/assets/images/new/folder-5.svg": "2134ab88beab72c729354a07a1475a71",
"assets/assets/images/new/folder-6.svg": "d6e842e47c2785eebe255a25f0fcf2e2",
"assets/assets/images/new/folder-7.svg": "5211161d05615a707eb91688bcdecf1c",
"assets/assets/images/new/folder-8.svg": "47e555c3de5a00d1c8a41e743d05716f",
"assets/assets/images/new/folder-9.svg": "cb0123327a124244ef8e6f6ad37bd5ff",
"assets/assets/images/new/folder.svg": "2c8ce781e41bd06bd5bf012df845aecc",
"assets/assets/images/new/forbidden.svg": "e3aff14edf7d03b08857ab736ff24eb9",
"assets/assets/images/new/funnel.svg": "a677f1e03483c562c443d963ebf02645",
"assets/assets/images/new/garbage-1.svg": "bd0add6f6e033b163862e6fe427de656",
"assets/assets/images/new/garbage-2.svg": "d957249b1dcd17eecac383ab4818467c",
"assets/assets/images/new/garbage.svg": "efc5bca2b59a3b52ca86438f40e9033f",
"assets/assets/images/new/gift.svg": "1344e9a998672c5bf969a6f9ed795d90",
"assets/assets/images/new/help.svg": "c1eedb498f8c4d0b8cd3cb9bd2b6f0e0",
"assets/assets/images/new/hide.svg": "d780443b05adc36fd2ce05d69002cd24",
"assets/assets/images/new/hold.svg": "8d3e785f0a915b395100835b191a02e5",
"assets/assets/images/new/home-1.svg": "427a7963dc72f9d956ed3bba8b9d6480",
"assets/assets/images/new/home-2.svg": "525c8dbe47c9f920988d32271a9221a2",
"assets/assets/images/new/home.svg": "d1d22c9a0b75e167f47bc53b44094ea5",
"assets/assets/images/new/hourglass-1.svg": "85f07c9cb8f1e7703eeff82128252392",
"assets/assets/images/new/hourglass-2.svg": "6c06032fa99117868f271999172e9293",
"assets/assets/images/new/hourglass-3.svg": "eb5b17ccae60b4805d74f430100f8b23",
"assets/assets/images/new/hourglass.svg": "8c2165b4529cf765cee2643dbd58badf",
"assets/assets/images/new/house.svg": "ae8d36be4f78a57253179991b16e8fc1",
"assets/assets/images/new/id-card-1.svg": "b16aa3d6df90fb79f7f647d6547250bf",
"assets/assets/images/new/id-card-2.svg": "13f8be362ad56a75262b587fd2a12a5c",
"assets/assets/images/new/id-card-3.svg": "2a96ab16e4704f2be37750eee9e59396",
"assets/assets/images/new/id-card-4.svg": "eec5ac720da1b1ab660962a1b183254b",
"assets/assets/images/new/id-card-5.svg": "dbc680308fdd2e9c8f84fade1286c924",
"assets/assets/images/new/id-card.svg": "70966ffe7e2b65d31ec02e80d3a5ed17",
"assets/assets/images/new/idea.svg": "ffe604b3e6a8eebb2fc3b6e6ac5cf3cd",
"assets/assets/images/new/incoming.svg": "9a2856f880be63913e9d937bc930ff01",
"assets/assets/images/new/infinity.svg": "724b3434ae75d1013d57ad7c9cc6f878",
"assets/assets/images/new/info.svg": "ff5b6345f1c57baf6ceb0d89641a3c19",
"assets/assets/images/new/internet.svg": "4c93145f7eb8d8b5d2b45627525675de",
"assets/assets/images/new/key.svg": "0c006d127ef7159b388f87f01d66ed21",
"assets/assets/images/new/lamp.svg": "01746e102a9250f5a297d54a4b904325",
"assets/assets/images/new/layers-1.svg": "9d46e985c20c4caf34d1570156d97a63",
"assets/assets/images/new/layers.svg": "24f393884fa4fb85b188a9a643c486c3",
"assets/assets/images/new/like-1.svg": "12aa4dc66b33df416cd41b95c3597c30",
"assets/assets/images/new/like-2.svg": "ec6223055097995a57e4bc7153d946dd",
"assets/assets/images/new/like.svg": "f4abe2fa6fc5c9f8a575cce7cd7abbed",
"assets/assets/images/new/link.svg": "6f6464e6de50a52de16c9335691e455e",
"assets/assets/images/new/list-1.svg": "4a4a516f45e1f43b638aec017ba7f66a",
"assets/assets/images/new/list.svg": "023034f69f080c710bbef9bf91c4262a",
"assets/assets/images/new/lock-1.svg": "2b122ddbc71e7e0b38f6fadbcf78a82f",
"assets/assets/images/new/lock.svg": "9f97382718ef54068cbe7b21892dcf5f",
"assets/assets/images/new/locked-1.svg": "0965c06be761356e48410ef66f819922",
"assets/assets/images/new/locked-2.svg": "2d2c6e60ca097d3b99d8264a1dfd3a63",
"assets/assets/images/new/locked-3.svg": "060931392ae73325124a3f815c1eea1d",
"assets/assets/images/new/locked-4.svg": "93f02a83c05efd95ea134b391f5aab08",
"assets/assets/images/new/locked-5.svg": "73965965fbb9fb23178e3d3a10877340",
"assets/assets/images/new/locked-6.svg": "ce6f8c83775497ce02475af9534d5174",
"assets/assets/images/new/locked.svg": "3196adb62484946591d5d1f2c07afdc0",
"assets/assets/images/new/login.svg": "20034d14c43b5a15d144c2dfe47cbbe4",
"assets/assets/images/new/magic-wand.svg": "75aaa67f3348289104b6d926ea1e7795",
"assets/assets/images/new/magnet-1.svg": "feaab44b8994fd8c43b3fc610c7b893c",
"assets/assets/images/new/magnet-2.svg": "01280d65727d4cead38233efda2348d9",
"assets/assets/images/new/magnet.svg": "851f52c177f5f2f8f210e932e15e7bf9",
"assets/assets/images/new/map-1.svg": "aa0143301dbff56df5596be7d6721cf9",
"assets/assets/images/new/map-2.svg": "b819c6802db81c964c8fd0e34fa3e6d3",
"assets/assets/images/new/map-location.svg": "e3779cbcbebc2188fa6130d5af090e47",
"assets/assets/images/new/map.svg": "c22fd5aef27c9a10cf61a60ea104af9c",
"assets/assets/images/new/megaphone-1.svg": "eb07e816b5ea12b72002233368f9558d",
"assets/assets/images/new/megaphone.svg": "4656639b7b68b2fe0b9591e70a310f82",
"assets/assets/images/new/menu-1.svg": "597d55c7cb03e1062ab7677d83e35917",
"assets/assets/images/new/menu-2.svg": "9788bcd7d1d02030932578896dd8899b",
"assets/assets/images/new/menu-3.svg": "62b121efa3d9fdf6055140e5438b2a23",
"assets/assets/images/new/menu-4.svg": "afa547a82aaa0f500dadf7def10e277f",
"assets/assets/images/new/menu.svg": "8787b035659ea8d4d1b44a61499e91e4",
"assets/assets/images/new/microphone-1.svg": "cde41a70580fdaeb4ad0278ff5b9b6dc",
"assets/assets/images/new/microphone.svg": "7eb8b8e53292d2dc5b872d6048a39b63",
"assets/assets/images/new/minus-1.svg": "82270484148ce3b37c73ba1b76b0c799",
"assets/assets/images/new/minus.svg": "c62e1b2f372b7863f1a2adbf895f105c",
"assets/assets/images/new/more-1.svg": "6c05bd37f307044187c5af40426c0d13",
"assets/assets/images/new/more-2.svg": "2c172837608dfd9e0dab173937d59b5e",
"assets/assets/images/new/more.svg": "67002cdc27875b311f63520063de4f5b",
"assets/assets/images/new/multiply-1.svg": "57b6967942c66910cf986f485b6e3f84",
"assets/assets/images/new/multiply.svg": "0e00f3f41793ec4ad73fdf477cf981b4",
"assets/assets/images/new/music-player-1.svg": "c512a014264da90ddb0205a6c2f2112b",
"assets/assets/images/new/music-player-2.svg": "3990b0a298071441cd8a8b35df52cde4",
"assets/assets/images/new/music-player-3.svg": "a887e086ed76ef143eeb776512856f7c",
"assets/assets/images/new/music-player.svg": "a98ed25580bc7966812f509238c7383d",
"assets/assets/images/new/mute.svg": "ef182bc4d1e0bae18f8c4beefcf3013f",
"assets/assets/images/new/muted.svg": "e653e76669f77ec70b2ae8b24483dfb3",
"assets/assets/images/new/navigation-1.svg": "5b8bdf41814ec16a0e15b89e8479b6bf",
"assets/assets/images/new/navigation.svg": "55bdb888d7b2acfbecb7a8c168336472",
"assets/assets/images/new/network.svg": "63f5c4878bab9d091a4dc7c358de6730",
"assets/assets/images/new/newspaper.svg": "8c9c7dbb60862ba6eb127136f7b16953",
"assets/assets/images/new/next.svg": "647f6e9fc8a5242c69c1c16b382233a2",
"assets/assets/images/new/note.svg": "580574972f71cdd7aa26f3fe9643e01d",
"assets/assets/images/new/notebook-1.svg": "bdaecbae0ab9d06bf09aca4936058eea",
"assets/assets/images/new/notebook-2.svg": "0d78c442acc1cb443fc765f91e725daa",
"assets/assets/images/new/notebook-3.svg": "d2a54841dddb28743886b182da5bb078",
"assets/assets/images/new/notebook-4.svg": "5f4d23f27733e4990da2dfa668e7cbef",
"assets/assets/images/new/notebook-5.svg": "62e815613321331d7bd057f0b3e1ec13",
"assets/assets/images/new/notebook.svg": "2e64a173540da047915a142da5ab22a5",
"assets/assets/images/new/notepad-1.svg": "cfcbc2392f68abf8138360c8f1e6d047",
"assets/assets/images/new/notepad-2.svg": "ede6b4da53e1dc1b7362c2f58e705165",
"assets/assets/images/new/notepad.svg": "8cb01747f9214d10469c4cf1afd3a77d",
"assets/assets/images/new/notification.svg": "c5ccfa607eebe995af465cce70e8604a",
"assets/assets/images/new/paper-plane-1.svg": "7f40cbee978a53e352f174c27a46ca36",
"assets/assets/images/new/paper-plane.svg": "8b6ae8e3e22ef924be43b79323ef73a8",
"assets/assets/images/new/pause-1.svg": "91c58454c9fae3bf2cf666f4b1f2c442",
"assets/assets/images/new/pause.svg": "df27fb02641b8f60b428d0f7e1b38bcb",
"assets/assets/images/new/percent-1.svg": "915969e194d2b43322cf5eb98e9d2332",
"assets/assets/images/new/percent.svg": "91d8b71d9ccc2e76b6927ef815bd09a4",
"assets/assets/images/new/perspective.svg": "9e2df3664681b60b204b5a1bc23f18b3",
"assets/assets/images/new/photo-camera-1.svg": "bb9bb898134c3fba16c7b3431596d6be",
"assets/assets/images/new/photo-camera.svg": "05599a237f6a6d343923e1650f6b004c",
"assets/assets/images/new/photos.svg": "fae4c11a1d7c4e33fbc6de8409b669ad",
"assets/assets/images/new/picture-1.svg": "3f7c986889bc416c38cc7ff359df50c7",
"assets/assets/images/new/picture-2.svg": "a5124fb3b9d04658b65b8bf1249d653b",
"assets/assets/images/new/picture.svg": "c76326cdf0e7bd71dd40ea1e69f8d365",
"assets/assets/images/new/pin.svg": "15d3c74b5e4340a3829b14c739960f58",
"assets/assets/images/new/placeholder-1.svg": "128bbe7cde5c277b530760e81fce7a54",
"assets/assets/images/new/placeholder-2.svg": "523b64995d5726cfdc302a1678f136ed",
"assets/assets/images/new/placeholder-3.svg": "0cd3348f80b7660fd74455c5ee68193a",
"assets/assets/images/new/placeholder.svg": "ffd19f1bf2af817a3c03b86675530fd5",
"assets/assets/images/new/placeholders.svg": "1654f65f43eb37f13bbc8cd8bd1e14af",
"assets/assets/images/new/play-button-1.svg": "0a7480b1226796bfbbe5a2f1dbe481da",
"assets/assets/images/new/play-button.svg": "734ba0f9e06de61988fba4e1e8a9bb11",
"assets/assets/images/new/plus.svg": "ed718a5fe4c2c476c20d3e21a9f22868",
"assets/assets/images/new/power.svg": "6d122f4001de07263eda6edce728d28d",
"assets/assets/images/new/previous.svg": "ba3762dfa1322bc475de47224c23db37",
"assets/assets/images/new/price-tag.svg": "45ad8fe5778ec8c65006815f008fcb22",
"assets/assets/images/new/print.svg": "3928e659610b58da6eeef4adc64406f0",
"assets/assets/images/new/push-pin.svg": "a6ed1466d142610aade4124034151d33",
"assets/assets/images/new/radar.svg": "219f78f1a59669f731f3ad3342e4cb7f",
"assets/assets/images/new/reading.svg": "eb5f515d3b24e8913fed5fddf67d2b15",
"assets/assets/images/new/record.svg": "5535b789c869edf126706120c3d42cda",
"assets/assets/images/new/repeat-1.svg": "4b52912470f8368ba5e3771157b59bd2",
"assets/assets/images/new/repeat.svg": "ebdf4c1060ae3ca0eb2ce55022fed73e",
"assets/assets/images/new/restart.svg": "2926b77ed974afd1251a5b2d0b4ebd9c",
"assets/assets/images/new/resume.svg": "5f5c2f5235a47aa5f203aed80e06f664",
"assets/assets/images/new/rewind-1.svg": "5ed02c130c098abc3b6c3aa8b86484e6",
"assets/assets/images/new/rewind.svg": "ca23c8908a857c7f08d60df6ae1e1edd",
"assets/assets/images/new/route.svg": "79e852601183ca910d7e87a077cd2e14",
"assets/assets/images/new/save.svg": "63335919af73fe3e9f9c75990b008c9c",
"assets/assets/images/new/search-1.svg": "b43c3e6d723a24f2d3645ecbf430fadf",
"assets/assets/images/new/search.svg": "278d8d8468abf147dbb87bba5b70f757",
"assets/assets/images/new/send.svg": "073058600feea251ba4a4ed0b9e0d44a",
"assets/assets/images/new/server-1.svg": "45f21ea7be43e02cf54966265bd18beb",
"assets/assets/images/new/server-2.svg": "1017c046d1d5d24a5ce68f8e223ccdb6",
"assets/assets/images/new/server-3.svg": "3968201d70f86397a39228869b48af6d",
"assets/assets/images/new/server.svg": "9f2d23a35fe3c0f89782f921455c03cb",
"assets/assets/images/new/settings-1.svg": "acb9421690aeecdad7066db9f73d098f",
"assets/assets/images/new/settings-2.svg": "bd0de670b06b1e7661735c15c6c319b0",
"assets/assets/images/new/settings-3.svg": "de7ed2b1016050a7fa27ce76d105b5d2",
"assets/assets/images/new/settings-4.svg": "79e0cbd2a3e35d15b7e829f86aef129f",
"assets/assets/images/new/settings-5.svg": "0844b197c4f18213fc3a97e703f1acd8",
"assets/assets/images/new/settings-6.svg": "a78265c8b5d3cbeedb8ab9c5a111ef4f",
"assets/assets/images/new/settings-7.svg": "75d485313560438d97ac6d65bfffa2da",
"assets/assets/images/new/settings-8.svg": "35c053760cacee86cdeedb9ee58611c9",
"assets/assets/images/new/settings-9.svg": "2b1d822d956072bc8f1e6a49bfb2c74c",
"assets/assets/images/new/settings.svg": "9df3cce54a2c4c739ac8acbc7467a816",
"assets/assets/images/new/share-1.svg": "7addf89d7f96530e14f6b1a2bc2b18c9",
"assets/assets/images/new/share-2.svg": "396ad24cddae73066a27752d7312238d",
"assets/assets/images/new/share.svg": "aa27163f2b829836c431c42474b716b0",
"assets/assets/images/new/shuffle-1.svg": "6892df060a093c96d64bdb632dcd621c",
"assets/assets/images/new/shuffle.svg": "af18f579d07af06c4e752c16099fc1da",
"assets/assets/images/new/shutdown.svg": "f37a69c9dc48d791dbe1d98f294e5c34",
"assets/assets/images/new/sign-1.svg": "d1dfd97c0631e790d64c7729a368977f",
"assets/assets/images/new/sign.svg": "d3be4d7eadbe69c2bd3c12222fa01245",
"assets/assets/images/new/skip.svg": "7d4602c2b28e558d9dcdd9729e0057d8",
"assets/assets/images/new/smartphone-1.svg": "7b17578a29dba0c59aa67d0020b4fb31",
"assets/assets/images/new/smartphone-10.svg": "e75dae086733996bab0d998ef83cd2e0",
"assets/assets/images/new/smartphone-11.svg": "61a06f8de5af4498acb29d7914485449",
"assets/assets/images/new/smartphone-2.svg": "8b16d9f2947e74780b481a40e6b03f8e",
"assets/assets/images/new/smartphone-3.svg": "95fc09d1ca70bac0107e079bd74d72df",
"assets/assets/images/new/smartphone-4.svg": "f784755a7f10f6ee1d65bdab69e4b396",
"assets/assets/images/new/smartphone-5.svg": "0ced74782dc95b75805cf8473cc332e5",
"assets/assets/images/new/smartphone-6.svg": "ce5bdc6349889529867fd7af183e3978",
"assets/assets/images/new/smartphone-7.svg": "d65f03f7b42dd4e0a647e810c300dc2d",
"assets/assets/images/new/smartphone-8.svg": "3274773ec4adf17a4b9169fd93529a1f",
"assets/assets/images/new/smartphone-9.svg": "cfc10d52b7ed612f2922ab37a1e5afd9",
"assets/assets/images/new/smartphone.svg": "51918e8475fa2ea35dac32836e03f186",
"assets/assets/images/new/speaker-1.svg": "81052888bb675fd1c008dde4ebcf4249",
"assets/assets/images/new/speaker-2.svg": "e068c9f883c83f048d922170131f635a",
"assets/assets/images/new/speaker-3.svg": "375c16f938822261d7eb6d4733f431fd",
"assets/assets/images/new/speaker-4.svg": "29b1ab2c51d941c242611b1dc7b5c7b4",
"assets/assets/images/new/speaker-5.svg": "a6f75525245d1dd71ee48fc5cbd7d1a3",
"assets/assets/images/new/speaker-6.svg": "47e222f8004515ac305dd2f9f0870de8",
"assets/assets/images/new/speaker-7.svg": "0853743260aa8b08838db755ed3264c4",
"assets/assets/images/new/speaker-8.svg": "36171613e4bc17039c1eeb63492474b4",
"assets/assets/images/new/speaker.svg": "7f6efa1e2227a0927926d9b600baca67",
"assets/assets/images/new/spotlight.svg": "86d141467c7c8621b39083d61ffc0a1a",
"assets/assets/images/new/star-1.svg": "d072b762de234e54b759b3e216a0fb9e",
"assets/assets/images/new/star.svg": "88688cf0265e297262d0cf7470c1609c",
"assets/assets/images/new/stop-1.svg": "ef5d2098ea9c8d3d926a6b1b900b6e01",
"assets/assets/images/new/stop.svg": "a2e06a56c4b95e5291a7125bd49a2d95",
"assets/assets/images/new/stopwatch-1.svg": "7b65f59e2155387e98982cc05188955f",
"assets/assets/images/new/stopwatch-2.svg": "5ab35feef2dee8959f214019c3530766",
"assets/assets/images/new/stopwatch-3.svg": "4aea96f09bcf2e8124a87a518c86bea9",
"assets/assets/images/new/stopwatch-4.svg": "f8fd0ed2305a34674a50f64ce9a82c7e",
"assets/assets/images/new/stopwatch.svg": "e49f21dc082c500c8092813477fa499a",
"assets/assets/images/new/street-1.svg": "9cf3e835abaf59167b81a361cb8c72fe",
"assets/assets/images/new/street.svg": "db260e9a28f20474fed0a1cf89854691",
"assets/assets/images/new/substract-1.svg": "bf7833142cd918514ced9049937ec975",
"assets/assets/images/new/substract.svg": "a9cbf907869c6d625d36acf16e4ff5c0",
"assets/assets/images/new/success.svg": "40eb9cc6d51d63d1dfd8a0ea29b8d700",
"assets/assets/images/new/switch-1.svg": "830617e4d71badb6e3bf18f5c596becd",
"assets/assets/images/new/switch-2.svg": "e510dbf1ce9cf56f2a97457161bd7e68",
"assets/assets/images/new/switch-3.svg": "a17f448626923f293a44fc46c98beafb",
"assets/assets/images/new/switch-4.svg": "b7d04a94bc10620541bb575981c5a46b",
"assets/assets/images/new/switch-5.svg": "78d69e67a6bb496c8ba98950796bc7fe",
"assets/assets/images/new/switch-6.svg": "0d5ed2c3b831c48cd3f699e857859870",
"assets/assets/images/new/switch-7.svg": "b329ab4a9100c7432ddd6e1de0d1a267",
"assets/assets/images/new/switch.svg": "189aaf011e1f3e645c9744d47c9c362a",
"assets/assets/images/new/tabs-1.svg": "04d3300402d7841902c1df271eadc350",
"assets/assets/images/new/tabs.svg": "3b0da8bd45ddbe0f2cf2d4a0cb87169e",
"assets/assets/images/new/target.svg": "903fbbf2b852a96f5e67f8cd0a02b224",
"assets/assets/images/new/television-1.svg": "ce6f854ea492c0d627cb35e09196013b",
"assets/assets/images/new/television.svg": "0373c1bdb231fd83e1ca634a3eaf02e8",
"assets/assets/images/new/time.svg": "47024ab5245006eee1c8de033d3d3d51",
"assets/assets/images/new/trash.svg": "3737f814d3fcdcda76b83c2b17393ab4",
"assets/assets/images/new/umbrella.svg": "d1de10b4246a47bff9f94d6b096b975c",
"assets/assets/images/new/unlink.svg": "b3e0db0d949d87a15c0c8887f5927dad",
"assets/assets/images/new/unlocked-1.svg": "002aec5749700edbd6d067669de12836",
"assets/assets/images/new/unlocked-2.svg": "0b76a48ab7b2e9c0cfb47ce26ecb75bd",
"assets/assets/images/new/unlocked.svg": "d44ca0f0297f72e06e9c7b41f081f294",
"assets/assets/images/new/upload.svg": "cd995de6a6330af25f7a3988f77f214b",
"assets/assets/images/new/user-1.svg": "3fe448a95e8feb0762af77291b2c8721",
"assets/assets/images/new/user-2.svg": "12e282f31dba3d023bf2cccda03955b1",
"assets/assets/images/new/user-3.svg": "e2d5f8097ffd66d5b38831412a014fb7",
"assets/assets/images/new/user-4.svg": "354e1a45105ea2fce65f4e4ce983028e",
"assets/assets/images/new/user-5.svg": "e76752b265adc87ec09e12535f5be5a4",
"assets/assets/images/new/user-6.svg": "bb1e61c712ed8b63ee9e005e4e4b4779",
"assets/assets/images/new/user-7.svg": "8d4b9e961d72b402daaac7dd09ef0a56",
"assets/assets/images/new/user.svg": "333cc8dbe0770d99bf44f52ca7a82492",
"assets/assets/images/new/users-1.svg": "053591a29f7661cdd6caaec76bc8af27",
"assets/assets/images/new/users.svg": "c98599a1a043eeefa5cbfeb50b7360c5",
"assets/assets/images/new/video-camera-1.svg": "ff8c3fdb72076d61ac2e882a7758fcf6",
"assets/assets/images/new/video-camera.svg": "4750cdb99bebcbb698fb4360febb44cf",
"assets/assets/images/new/video-player-1.svg": "1c31228c94b0f655bae2b5f5f70a3327",
"assets/assets/images/new/video-player-2.svg": "e409cb5dd403d01033252e83b1a81e51",
"assets/assets/images/new/video-player.svg": "51950ccab99f8fc199200d231de7438c",
"assets/assets/images/new/view-1.svg": "939129f5581da52dcc57a6a1f9eacc89",
"assets/assets/images/new/view-2.svg": "cf8f7fef8f454a91b88fae21c9c489cb",
"assets/assets/images/new/view.svg": "e884c56cf4b4b443c09e19b14c59ecdf",
"assets/assets/images/new/volume-control-1.svg": "246f64f882809f85b519bc82824b41de",
"assets/assets/images/new/volume-control.svg": "d254af5f5c5931883aa4d666a5bb2d9e",
"assets/assets/images/new/warning.svg": "d42f796dc3223d212786a82208f09d64",
"assets/assets/images/new/wifi-1.svg": "de5b4d72b6ccfe96a60fed131237ba18",
"assets/assets/images/new/wifi.svg": "8a3f1dac962d6309be6f264ac76bd600",
"assets/assets/images/new/windows-1.svg": "ddf6687b24dd4c81466a50d8d4aeab36",
"assets/assets/images/new/windows-2.svg": "97ca56e6287da303924e288fd7c8b7f3",
"assets/assets/images/new/windows-3.svg": "b4513284c3d61a700ec2627ff4ea3777",
"assets/assets/images/new/windows-4.svg": "9b1573de29da02a56587d602a5d24132",
"assets/assets/images/new/windows.svg": "e15d6020bb77286e205fd3d3e944a24a",
"assets/assets/images/new/wireless-internet.svg": "948916eef997e8bd66409e8fa337675e",
"assets/assets/images/new/worldwide-1.svg": "5335f3ca3f166d38a0b1d1dc5df638e9",
"assets/assets/images/new/worldwide.svg": "5640cdf9360b6705221c05a19bd2a980",
"assets/assets/images/new/zoom-in.svg": "a7cc0e12145ba6e1408918f9da62a4e1",
"assets/assets/images/new/zoom-out.svg": "5e8fbc048d43b51d8b7fe2ea8ec0c586",
"assets/assets/images/opportunities_color.svg": "dcd424a0205ea6a639cd58fb8b857e0c",
"assets/assets/images/opportunities_icon.svg": "4aadfb1785abcdfc1060d7ab649c7404",
"assets/assets/images/profile_settings_icon.svg": "141b5c59dfc1b0fb146d405ec406bdb7",
"assets/assets/images/settings.svg": "f4450cc7d89bf412870fa01ad8ad3306",
"assets/assets/images/shelf.png": "b03c0edeb20e5443e3202f2752683fe2",
"assets/assets/images/tasks_icon.svg": "e102cdfd646954b4cd93f07947300ee9",
"assets/assets/images/teams_icon.svg": "a72c458ebebafba60d6d4c245c5ecf9a",
"assets/assets/images/users.svg": "d33f0d939b8a94ee208a2ccc425f9b11",
"assets/assets/images/uyum-erp.png": "6d3970d8ddb1f9947f271f2a01f94475",
"assets/assets/images/uyum-logo.png": "2dc2344976afb3150cd83246dca04e68",
"assets/assets/images/warehouse.png": "a085dd7d38d7daf51875743b4739b1dd",
"assets/assets/images/warehouse2.png": "cb3004fc378dc027fa15c067bc788689",
"assets/assets/images/warehouseitem.png": "e3c23e9b5baf28c17d2fe25247f73f0c",
"assets/assets/language/az.json": "4d2978004a8085669c385db7f8bf9e10",
"assets/assets/language/en.json": "8deff75d52192a35377f6f9a5dea4f00",
"assets/assets/language/tr.json": "8b36e7255e3dd85d09f1fa14f226a805",
"assets/assets/language/_az.json": "aea494270a1ff3e3a05477ad69e7673d",
"assets/assets/language/_en.json": "8b18801af65d5be7acad29d4ff4f87d4",
"assets/assets/sounds/error.wav": "fa60b2f3569ebcad671296d8e09bc3e0",
"assets/assets/sounds/successful-read.wav": "e843c24f38e08b93ac6e1b68a0214af9",
"assets/assets/vehicle_optimizaton/viewer.html": "4d02aa786f6241186038b58f20caec7c",
"assets/assets/vehicle_optimizaton/viewer.js": "f9e297a6d86396c03697c11f0b7658f2",
"assets/assets/versions/versions.json": "a977d8d5dc376fa2d6565831b16de485",
"assets/assets/version_notes/2.1.1.json": "a8588d18ab05ac64f6e75cd0580b9a8f",
"assets/assets/version_notes/2.1.2.json": "90a9ff0376a97e6743effa92626a2695",
"assets/assets/version_notes/2.1.3.json": "3b97f08e2f09fdd9db22e63a6aebe9fb",
"assets/assets/version_notes/2.1.4.json": "3b97f08e2f09fdd9db22e63a6aebe9fb",
"assets/FontManifest.json": "24318b0993e324608d4127c3bd9f02c4",
"assets/fonts/MaterialIcons-Regular.otf": "f7fc32c1a48b788da1d87175156e5b24",
"assets/NOTICES": "48e384e3b9c7112758318f2c1c99f766",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/fluttertoast/assets/toastify.css": "a85675050054f179444bc5ad70ffc635",
"assets/packages/fluttertoast/assets/toastify.js": "56e2c9cedd97f10e7e5f1cebd85d53e3",
"assets/packages/flutter_js/assets/js/fetch.js": "277e0c5ec36810cbe57371a4b7e26be0",
"assets/packages/syncfusion_flutter_datagrid/assets/font/FilterIcon.ttf": "b8e5e5bf2b490d3576a9562f24395532",
"assets/packages/syncfusion_flutter_datagrid/assets/font/UnsortIcon.ttf": "acdd567faa403388649e37ceb9adeb44",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "20641ef80766f467e0c9d1ce09f64b8f",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "25d9c6b5eb813dfc1033a95cc35e867d",
"/": "25d9c6b5eb813dfc1033a95cc35e867d",
"main.dart.js": "a31d07ad1e8a582e4abb719a4d9e17ce",
"manifest.json": "d8f0598a7fac55668ee6d07e34807592",
"splash/img/dark-1x.png": "b101bf285f5b11db553814077715d035",
"splash/img/dark-2x.png": "35f03ac3a9bd50929bc8319e29914c14",
"splash/img/dark-3x.png": "f0d8c403ca4a1a54f311d09b6bae9ede",
"splash/img/dark-4x.png": "08fdd104d071554e7e4b0f23b7a10622",
"splash/img/light-1x.png": "b101bf285f5b11db553814077715d035",
"splash/img/light-2x.png": "35f03ac3a9bd50929bc8319e29914c14",
"splash/img/light-3x.png": "f0d8c403ca4a1a54f311d09b6bae9ede",
"splash/img/light-4x.png": "08fdd104d071554e7e4b0f23b7a10622",
"splash/splash.js": "123c400b58bea74c1305ca3ac966748d",
"splash/style.css": "8632f66b778ab6afb1cdff5a5d50857a",
"version.json": "d8f759d03e319d19c2475ba773b81ee6"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
