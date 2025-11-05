export class LeiRecordDto {
    lei: string;
    legalName: string;
    addressLines: string[];
    country: string;
}

export class GleifResponseDto {
    data: LeiRecordDto[];

    constructor(data: LeiRecordDto[]) {
        this.data = data;
    }
}