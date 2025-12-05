import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './dto/products.dto';

@Injectable()
export class ProductsService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateProductDto) {
        return this.prisma.product.create({
            data: {
                name: dto.name,
                description: dto.description,
                price: dto.price,
                stock: dto.stock,
                images: dto.images || [],
                categoryId: dto.categoryId,
            },
        });
    }

    async findAll(query: ProductQueryDto) {
        const { search, categoryId, page = 1, limit = 20 } = query;
        const skip = (page - 1) * limit;

        const where: any = { isActive: true };
        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
            ];
        }
        if (categoryId) {
            where.categoryId = categoryId;
        }

        const [products, total] = await Promise.all([
            this.prisma.product.findMany({
                where,
                skip,
                take: limit,
                include: { category: true },
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.product.count({ where }),
        ]);

        return {
            data: products,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: string) {
        const product = await this.prisma.product.findUnique({
            where: { id },
            include: { category: true },
        });
        if (!product) throw new NotFoundException(`Product with ID ${id} not found`);
        return product;
    }

    async update(id: string, dto: UpdateProductDto) {
        await this.findOne(id); // Ensure existence
        return this.prisma.product.update({
            where: { id },
            data: dto,
        });
    }

    async remove(id: string) {
        await this.findOne(id);
        // Soft delete usually, but here we might do specific logic or strictly delete if no orders
        // For now, let's use the 'isActive' flag logic if we wanted soft delete, but schema has isActive.
        // Let's assume remove means deactivating for safety or delete if unused.
        // Implementing strict delete for now as per method name, but user might prefer soft delete.
        // Let's do soft delete by setting isActive to false as "remove" in this context is safer.
        return this.prisma.product.update({
            where: { id },
            data: { isActive: false },
        });
    }
}
