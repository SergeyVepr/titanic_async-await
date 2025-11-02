import readline from "node:readline";
import fs from "node:fs";

export class Titanic {
    constructor(src, separator) {
        this.src = src;
        this.separator = separator;
    }


    async totalFares() {
        let res = {
            totalFares: 0,
        }
        await this._processLines(cells => {
            if (cells[9]) {
                res.totalFares += +cells[9];
            }
        })
        return res
    }

    async avgFaresByClasses() {
        let res = {};
        await this._processLines(cells => {
            if (cells[9]) {
                const info = {pClass: cells[2], fare: +cells[9]}
                const key = info.pClass;
                if (!res[key]) {
                    res[key] = [];
                }
                res[key].push(info.fare);
            }
        })
        for (const key in res) {
            res[key] = +(res[key].reduce((a, b) => a + b) / res[key].length).toFixed(2);
        }
        return res

    }

    async totalSurvived() {
        let res = {};
        await this._processLines(cells => {
            const key = +cells[1] ? 'Survived' : 'Non survived';
            if (!res[key]) {
                res[key] = 0;
            }
            res[key]++;
        })
        return res

    }

    async totalSurvivedByGender() {
        let res = {};
        await this._processLines(cells => {
            const key = this._survivedGender(cells[4], cells[1]);
            if (!res[key]) {
                res[key] = 0;
            }
            res[key]++;
        })
        return res
    }

    async totalSurvivedChildren() {
        let res = {};
        await this._processLines(cells => {
            const key = +cells[5] ? 'Children survived' : 'Children non survived';
            if (!res[key]) {
                res[key] = 0;
            }
            res[key]++;
        })
        return res;

    }


    async getStatsByObject() {
        return {
            totalFares: await this.totalFares(),
            avgFaresByClasses: await this.avgFaresByClasses(),
            totalSurvived: await this.totalSurvived(),
            totalSurvivedByGender: await this.totalSurvivedByGender(),
            totalSurvivedChildren: await this.totalSurvivedChildren()
        };
    }

    _survivedGender(gender, survived) {
        survived = +survived ? 'survived' : 'non survived';
        return gender + " " + survived;
    }

    async _processLines(process) {
        const reader = readline.createInterface({
            input: fs.createReadStream(this.src, 'utf8'),
            crlfDelay: Infinity
        });
        let isFirstLine = true;
        for await(const line of reader) {
            if (isFirstLine) {
                isFirstLine = false;
                continue;
            }
            const cells = line.split(this.separator);
            process(cells);

        }
    }
}
