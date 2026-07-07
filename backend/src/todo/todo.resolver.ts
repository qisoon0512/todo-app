import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { TodoService } from './todo.service';
import { CreateTodoInput, UpdateTodoInput } from './dto/todo.types';

@Resolver('Todo')
export class TodoResolver {
  constructor(private readonly todoService: TodoService) {}

  @Query('todos')
  findAll() {
    return this.todoService.findAll();
  }

  @Query('todo')
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.todoService.findOne(id);
  }

  @Mutation('createTodo')
  create(@Args('input') input: CreateTodoInput) {
    return this.todoService.create(input);
  }

  @Mutation('updateTodo')
  update(
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateTodoInput,
  ) {
    return this.todoService.update(id, input);
  }

  @Mutation('deleteTodo')
  remove(@Args('id', { type: () => Int }) id: number) {
    return this.todoService.remove(id);
  }
}
