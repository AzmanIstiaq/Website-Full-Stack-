import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Comment } from "../entity/comment.entity";
import { Application } from "../entity/application.entity";
import { Lecturer } from "../entity/lecturer.entity";

// controller modeled using week8/activity1 Lab resource 'UserController.ts'

export class CommentController {
  private commentRepository = AppDataSource.getRepository(Comment);
  private applicationRepository = AppDataSource.getRepository(Application);
  private lecturerRepository = AppDataSource.getRepository(Lecturer);

  // get all comments

  async getAll(request: Request, response: Response) {
    const comments = await this.commentRepository.find({
      relations: ["application", "lecturer"] // https://stackoverflow.com/questions/59031198/typeorm-how-to-get-relations-of-relations
    });
    return response.json(comments);
  }

  // get a comment by ID

  async getOne(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const comment = await this.commentRepository.findOne({
      where: { commentID: id },
      relations: ["application", "lecturer"]
    });

    if (!comment) {
      return response.status(404).json({ message: "Comment not found" });
    }
    return response.json(comment);
  }

  // create a new comment
  
  async create(request: Request, response: Response) {
    const { lecturerID, applicationID, content } = request.body;

    try {
      const lecturer = await this.lecturerRepository.findOne({ where: { userID: lecturerID } });
      const application = await this.applicationRepository.findOne({ where: { applicationID } });

      if (!lecturer || !application) {
        return response.status(400).json({ message: "Invalid lecturer or application ID" });
      }

      const comment = this.commentRepository.create({
        lecturer,
        application,
        content
      });

      const savedComment = await this.commentRepository.save(comment);
      return response.status(201).json(savedComment);
    } catch (error) {
      return response.status(400).json({ message: "Error creating comment", error });
    }
  }

  // delete a comment

  async remove(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const commentToRemove = await this.commentRepository.findOne({
      where: { commentID: id }
    });

    if (!commentToRemove) {
      return response.status(404).json({ message: "Comment not found" });
    }

    await this.commentRepository.remove(commentToRemove);
    return response.json({ message: "Comment removed successfully" });
  }

  // update a comment

  async update(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const { content } = request.body;

    let commentToUpdate = await this.commentRepository.findOne({
      where: { commentID: id }
    });

    if (!commentToUpdate) {
      return response.status(404).json({ message: "Comment not found" });
    }

    commentToUpdate.content = content;

    try {
      const updatedComment = await this.commentRepository.save(commentToUpdate);
      return response.json(updatedComment);
    } catch (error) {
      return response.status(400).json({ message: "Error updating comment", error });
    }
  }
}  
