import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Course } from './schemas/course.schema';
import { Model } from 'mongoose'

@Injectable()
export class CourseService {
  constructor(@InjectModel(Course.name) private courseModel: Model<Course> ) {}
  

 async create(createCourseDto: CreateCourseDto) {
    return await this.courseModel.create({
      name: createCourseDto.name,
      description: createCourseDto.description,
      level: createCourseDto.level,
      price: createCourseDto.price,
    })
  }

  async findAll() {
    return await this.courseModel.find();
  }

  async findOne(id: string) {
    const course = await this.courseModel.findById({_id: id})

    if(!course) {
      throw new NotFoundException("Course not found")
    }
    return course;
  }

  async update(id: string, updateCourseDto: UpdateCourseDto) {

  const updatedCourse = await this.courseModel.findByIdAndUpdate(
        { _id: id },
        updateCourseDto,
        { new: true }
      );

  if (!updatedCourse) {
    throw new NotFoundException("course not found")
  }

    return updatedCourse;
  }

  async remove(id: string) {

    const deleteCourse = await this.courseModel.findByIdAndDelete({_id: id});

    if(!deleteCourse) {
      throw new NotFoundException('course not found')
    }
    return {
      message: "Course deleted successfully"
    };
  }
}
