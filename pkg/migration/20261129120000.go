// Vikunja is a to-do list application to facilitate your life.
// Copyright 2018-present Vikunja and contributors. All rights reserved.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

package migration

import (
	"src.techknowlogick.com/xormigrate"
	"xorm.io/xorm"
)

// Mandarin: the recipes a shopping item was added for ("for Lasagne").
// Only the new column: partialSync keeps the rest of the table as is.

type shoppingItems20261129120000 struct {
	Recipes []string `xorm:"text null json"`
}

func (shoppingItems20261129120000) TableName() string {
	return "shopping_items"
}

func init() {
	migrations = append(migrations, &xormigrate.Migration{
		ID:          "20261129120000",
		Description: "Mandarin: the recipes a shopping item was added for",
		Migrate: func(tx *xorm.Engine) error {
			return partialSync(tx, shoppingItems20261129120000{})
		},
		Rollback: func(tx *xorm.Engine) error {
			return dropTableColum(tx, "shopping_items", "recipes")
		},
	})
}
