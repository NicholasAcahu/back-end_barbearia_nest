import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post, Put, UseGuards } from "@nestjs/common";
import { BarbeariaService } from "../service/barbearia.service";
import { JwtAuthGuard } from "../jwt/jwt-auth.guard";
import { Barbearia } from "../entity/barbearia.entity";
import { BarbeariaDTO, CreateBarbeariaDTO, UpdateBarbeariaDTO } from "../dto/barbearia.dto";

@Controller("barbearia")
export class BarbeariaController {
    constructor(private readonly barbeariaService: BarbeariaService){}

    @UseGuards(JwtAuthGuard)
    @Post()
    async createBarbearia(@Body() barbeariaDTO: CreateBarbeariaDTO) {
        return await this.barbeariaService.createBarbearia(barbeariaDTO)
    }

    @UseGuards(JwtAuthGuard)
    @Get("getBarbeariaId/:id")
    async findBarbeariaId(@Param("id", ParseUUIDPipe) id: string): Promise<Barbearia>{
        return await this.barbeariaService.findByBarbeariaId(id)
    }

    @UseGuards(JwtAuthGuard)
    @Put("edit/:id")
    async updateBarbeariaId(
        @Param("id", ParseUUIDPipe) id: string,
        @Body() body: UpdateBarbeariaDTO,
    ): Promise<BarbeariaDTO> {
        return await this.barbeariaService.updateBarbearia(id, body)
    }

    @UseGuards(JwtAuthGuard)
    @Delete("delete/:id")
    async deleteBarbearia(@Param("id", ParseUUIDPipe) id: string): Promise<{message: string}> {
        await this.barbeariaService.deleteBarbearia(id);
        return { message: `Barbearia deletada com sucesso` }
    }

}